import { useEffect } from "react"
import { createRoot } from "react-dom/client"
import "materialize-css/dist/css/materialize.min.css"

const App = () => {
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "assets/three.min.js"
    script.type = "module"
    document.body.appendChild(script)

    const orbitScript = document.createElement("script")
    orbitScript.src = "assets/OrbitControls.js"
    orbitScript.type = "module"
    document.body.appendChild(orbitScript)

    const initSimulation = () => {
      var scene, camera, controls, fieldOfView, aspectRatio, nearPlane, farPlane,
        shadowLight, backLight, light, renderer, container, floor, lion, fan,
        HEIGHT, WIDTH, windowHalfX, windowHalfY, isBlowing = false,
        mousePos = { x: 0, y: 0 }

      const onWindowResize = () => {
        HEIGHT = window.innerHeight
        WIDTH = window.innerWidth
        windowHalfX = WIDTH / 2
        windowHalfY = HEIGHT / 2
        renderer.setSize(WIDTH, HEIGHT)
        camera.aspect = WIDTH / HEIGHT
        camera.updateProjectionMatrix()
      }

      const handleMouseMove = e => { mousePos = { x: e.clientX, y: e.clientY } }
      const handleMouseDown = () => { isBlowing = true }
      const handleMouseUp = () => { isBlowing = false }
      const handleTouchStart = e => { e.touches.length > 1 && (e.preventDefault(), mousePos = { x: e.touches[0].pageX, y: e.touches[0].pageY }, isBlowing = true) }
      const handleTouchEnd = () => { mousePos = { x: windowHalfX, y: windowHalfY }; isBlowing = false }
      const handleTouchMove = e => {  e.touches.length === 1 && (e.preventDefault(), mousePos = { x: e.touches[0].pageX, y: e.touches[0].pageY }) }

      const init = () => {
        scene = new THREE.Scene()
        HEIGHT = window.innerHeight
        WIDTH = window.innerWidth
        aspectRatio = WIDTH / HEIGHT
        fieldOfView = 60
        nearPlane = 1
        farPlane = 2000
        camera = new THREE.PerspectiveCamera(fieldOfView, aspectRatio, nearPlane, farPlane)
        camera.position.z = 800
        camera.position.y = 0
        camera.lookAt(new THREE.Vector3(0, 0, 0))
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
        renderer.setSize(WIDTH, HEIGHT)
        renderer.shadowMap.enabled = true
        container = document.getElementById("world")
        container.appendChild(renderer.domElement)
        windowHalfX = WIDTH / 2
        windowHalfY = HEIGHT / 2
        window.addEventListener("resize", onWindowResize, false)
        document.addEventListener("mousemove", handleMouseMove, false)
        document.addEventListener("mousedown", handleMouseDown, false)
        document.addEventListener("mouseup", handleMouseUp, false)
        document.addEventListener("touchstart", handleTouchStart, false)
        document.addEventListener("touchend", handleTouchEnd, false)
        document.addEventListener("touchmove", handleTouchMove, false)
      }

      const createLights = () => {
        light = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.5)
        shadowLight = new THREE.DirectionalLight(0xffffff, 0.8)
        shadowLight.position.set(200, 200, 200)
        shadowLight.castShadow = true
        shadowLight.shadowDarkness = 0.2
        backLight = new THREE.DirectionalLight(0xffffff, 0.4)
        backLight.position.set(-100, 200, 50)
        backLight.castShadow = true
        backLight.shadowDarkness = 0.1
        scene.add(backLight)
        scene.add(light)
        scene.add(shadowLight)
      }

      const createFloor = () => {
        floor = new THREE.Mesh(
          new THREE.PlaneBufferGeometry(1000, 500),
          new THREE.MeshBasicMaterial({ color: 0xebe5e7 })
        )
        floor.rotation.x = -Math.PI / 2
        floor.position.y = -100
        floor.receiveShadow = true
        scene.add(floor)
      }

      const createLion = () => { lion = new Lion(); scene.add(lion.threegroup) }
      const createFan = () => { fan = new Fan(); fan.threegroup.position.z = 350; scene.add(fan.threegroup) }

      const loop = () => {
        render()
        const dx = mousePos.x - windowHalfX
        const dy = mousePos.y - windowHalfY
        fan.isBlowing = isBlowing
        fan.update(dx, dy)
        isBlowing ? lion.cool(dx, dy) : lion.look(dx, dy)
        requestAnimationFrame(loop)
      }

      const render = () => { controls && controls.update(); renderer.render(scene, camera) }

      init()
      createLights()
      createFloor()
      createLion()
      createFan()
      loop()
    }

    script.onload = orbitScript.onload = initSimulation
  }, [])

  return (
    <>
      <div id="world" style={{ background: "#ebe5e7", position: "absolute", width: "100%", height: "100%", overflow: "hidden" }} />
      <div
        id="instructions"
        style={{
          position: "absolute",
          width: "100%",
          top: "50%",
          marginTop: "120px",
          fontFamily: "'Open Sans', sans-serif",
          color: "#653f4c",
          fontSize: "0.9em",
          textTransform: "uppercase",
          textAlign: "center",
          userSelect: "none",
        }}
      >
        Press and drag to make wind
        <br />
        <span style={{ color: "#993f4c", fontSize: "0.8em" }}>
          the lion will surely appreciate
        </span>
      </div>
      <div
        id="credits"
        style={{
          position: "absolute",
          width: "100%",
          bottom: "20px",
          fontFamily: "'Open Sans', sans-serif",
          color: "#b297a2",
          fontSize: "0.7em",
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        &copy; Credits <a href="#">Link</a>
      </div>
    </>
  )
}

const rootElement = document.createElement("div")
document.body.appendChild(rootElement)
createRoot(rootElement).render(<App />)

export default App
