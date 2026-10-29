import { useEffect, useRef, useState } from 'react'

export default function SculpturalE({ paused = false }) {
  const canvas = useRef(null)
  const stopped = useRef(paused)
  const dirty = useRef(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    stopped.current = paused
    dirty.current = true
  }, [paused])

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const gl = el.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false })
    if (!gl) {
      el.dataset.webglStatus = 'unavailable'
      return
    }

    const vertex =
      'attribute vec3 aPosition;attribute vec3 aNormal;uniform vec3 uRotation;uniform float uAspect;varying vec3 vNormal;varying vec3 vPosition;void main(){vec3 c=cos(uRotation),s=sin(uRotation);mat3 rx=mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x);mat3 ry=mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y);mat3 rz=mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.);mat3 m=rz*ry*rx;vec3 p=m*aPosition;vPosition=p;vNormal=m*aNormal;p.z-=4.8;gl_Position=vec4(p.x*2.65/uAspect,p.y*2.65,-1.004*p.z-0.2,-p.z);}'
    const fragment =
      'precision highp float;varying vec3 vNormal;varying vec3 vPosition;void main(){vec3 n=normalize(vNormal);vec3 view=normalize(vec3(0.,0.,4.8)-vPosition);vec3 r=reflect(-view,n);float horizon=smoothstep(-.22,.28,r.y);vec3 low=vec3(.045,.06,.045);vec3 high=vec3(.91,.94,.88);vec3 col=mix(low,high,horizon);float bands=pow(.5+.5*sin(r.y*11.+r.x*3.),7.);col*=.54+.46*bands;col+=vec3(.46,.49,.39)*pow(max(dot(n,normalize(vec3(-2.,4.,3.))),0.),2.);col+=vec3(.56,.66,.06)*pow(max(dot(n,normalize(vec3(2.,-2.,1.))),0.),9.);float rim=pow(1.-max(dot(n,view),0.),3.);col+=vec3(.2,.22,.15)*rim;col+=vec3(1.)*pow(max(dot(reflect(-normalize(vec3(-2.,3.,4.)),n),view),0.),70.)*.7;gl_FragColor=vec4(pow(col,vec3(.85)),1.);}'

    const shaders = [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment]
    ]
    const program = gl.createProgram()
    const compiled = shaders.map(([type, source]) => {
      const sh = gl.createShader(type)
      gl.shaderSource(sh, source)
      gl.compileShader(sh)
      gl.attachShader(program, sh)
      return sh
    })
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      el.dataset.webglStatus = gl.getProgramInfoLog(program) || 'link-failed'
      return
    }
    gl.useProgram(program)

    const points = [
      [-0.92, -1.24],
      [0.92, -1.24],
      [0.92, -0.74],
      [-0.34, -0.74],
      [-0.34, -0.25],
      [0.68, -0.25],
      [0.68, 0.25],
      [-0.34, 0.25],
      [-0.34, 0.74],
      [0.92, 0.74],
      [0.92, 1.24],
      [-0.92, 1.24]
    ]
    const inset = 0.065
    const inner = points.map((p, i) => {
      const a = points[(i + points.length - 1) % points.length]
      const b = points[(i + 1) % points.length]
      const u = [p[0] - a[0], p[1] - a[1]]
      const v = [b[0] - p[0], b[1] - p[1]]
      const ul = Math.hypot(...u)
      const vl = Math.hypot(...v)
      const n1 = [-u[1] / ul, u[0] / ul]
      const n2 = [-v[1] / vl, v[0] / vl]
      const den = 1 + n1[0] * n2[0] + n1[1] * n2[1]
      return [p[0] + (inset * (n1[0] + n2[0])) / den, p[1] + (inset * (n1[1] + n2[1])) / den]
    })

    const triangles = []
    const indices = inner.map((_, i) => i)
    const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    let guard = 0
    while (indices.length > 3 && guard++ < 100) {
      let found = false
      for (let j = 0; j < indices.length; j++) {
        const a = indices[(j + indices.length - 1) % indices.length]
        const b = indices[j]
        const c = indices[(j + 1) % indices.length]
        if (cross(inner[a], inner[b], inner[c]) <= 0) continue
        const contains = indices.some(
          (k) =>
            k !== a &&
            k !== b &&
            k !== c &&
            cross(inner[a], inner[b], inner[k]) >= 0 &&
            cross(inner[b], inner[c], inner[k]) >= 0 &&
            cross(inner[c], inner[a], inner[k]) >= 0
        )
        if (contains) continue
        triangles.push([a, b, c])
        indices.splice(j, 1)
        found = true
        break
      }
      if (!found) break
    }
    if (indices.length === 3) triangles.push(indices)

    const vertices = []
    const normals = []
    const tri = (a, b, c) => {
      const u = b.map((v, i) => v - a[i])
      const v = c.map((q, i) => q - a[i])
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
      const l = Math.hypot(...n) || 1
      vertices.push(...a, ...b, ...c)
      for (let j = 0; j < 3; j++) normals.push(...n.map((q) => q / l))
    }
    const at = (p, z) => [p[0], p[1], z]

    for (const t of triangles) {
      tri(at(inner[t[0]], 0.36), at(inner[t[1]], 0.36), at(inner[t[2]], 0.36))
      tri(at(inner[t[2]], -0.36), at(inner[t[1]], -0.36), at(inner[t[0]], -0.36))
    }
    for (let i = 0; i < points.length; i++) {
      const j = (i + 1) % points.length
      const a = points[i]
      const b = points[j]
      const ai = inner[i]
      const bi = inner[j]
      tri(at(a, -0.29), at(b, -0.29), at(b, 0.29))
      tri(at(a, -0.29), at(b, 0.29), at(a, 0.29))
      tri(at(a, 0.29), at(b, 0.29), at(bi, 0.36))
      tri(at(a, 0.29), at(bi, 0.36), at(ai, 0.36))
      tri(at(b, -0.29), at(a, -0.29), at(ai, -0.36))
      tri(at(b, -0.29), at(ai, -0.36), at(bi, -0.36))
    }

    const buffers = []
    for (const [name, data] of [
      ['aPosition', vertices],
      ['aNormal', normals]
    ]) {
      const b = gl.createBuffer()
      buffers.push(b)
      gl.bindBuffer(gl.ARRAY_BUFFER, b)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
      const loc = gl.getAttribLocation(program, name)
      gl.enableVertexAttribArray(loc)
      gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0)
    }

    gl.enable(gl.DEPTH_TEST)
    gl.clearColor(0, 0, 0, 0)
    const rot = gl.getUniformLocation(program, 'uRotation')
    const aspect = gl.getUniformLocation(program, 'uAspect')
    let width = 0
    let height = 0
    let raf = 0
    let visible = true
    let t = 0
    let last = 0
    let px = 0
    let py = 0
    let currentX = 0.15
    let currentY = -0.55

    const mouse = (e) => {
      if (stopped.current) return
      const rect = el.getBoundingClientRect()
      px = ((e.clientX - rect.left) / rect.width - 0.5) * 0.55
      py = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35
      dirty.current = true
    }
    const leave = () => {
      px = 0
      py = 0
      dirty.current = true
    }
    el.addEventListener('pointermove', mouse)
    el.addEventListener('pointerleave', leave)

    const resize = new ResizeObserver(() => {
      const r = el.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio, 1.5)
      width = r.width
      height = r.height
      const w = Math.round(width * dpr)
      const h = Math.round(height * dpr)
      if (el.width !== w) el.width = w
      if (el.height !== h) el.height = h
      gl.viewport(0, 0, el.width, el.height)
      dirty.current = true
    })
    resize.observe(el)

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting
        dirty.current = true
      },
      { rootMargin: '100px' }
    )
    io.observe(el)

    const loss = (e) => {
      e.preventDefault()
      setReady(false)
    }
    el.addEventListener('webglcontextlost', loss)

    const draw = (time) => {
      const dt = Math.min((time - last) / 1000, 0.05)
      last = time
      if (visible && !document.hidden && (!stopped.current || dirty.current)) {
        if (!stopped.current) t += dt
        currentX += (0.1 + Math.sin(t * 0.35) * 0.13 + py - currentX) * 0.035
        currentY += (-0.52 + Math.sin(t * 0.32) * 0.56 + px - currentY) * 0.035
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        gl.uniform3f(rot, currentX, currentY, -0.16 + Math.sin(t * 0.26) * 0.07)
        gl.uniform1f(aspect, width / Math.max(height, 1))
        gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 3)
        dirty.current = false
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    el.dataset.webglStatus = 'ready'
    setReady(true)

    return () => {
      cancelAnimationFrame(raf)
      resize.disconnect()
      io.disconnect()
      el.removeEventListener('pointermove', mouse)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('webglcontextlost', loss)
      buffers.forEach((b) => gl.deleteBuffer(b))
      compiled.forEach((s) => gl.deleteShader(s))
      gl.deleteProgram(program)
    }
  }, [])

  return (
    <div className={'j-e-sculpture ' + (ready ? 'is-ready' : '')}>
      <span className="j-e-fallback" aria-hidden="true">
        E
      </span>
      <canvas
        ref={canvas}
        aria-label="Animated three-dimensional metallic E sculpture. Move your pointer to turn it."
        role="img"
      />
      <span className="j-sculpture-shadow" />
    </div>
  )
}
