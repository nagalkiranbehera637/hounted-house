import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { Sky } from 'three/addons/objects/Sky.js'

const gui = new GUI()

// Canvas
const canvas = document.querySelector('#canvas')

// Scene
const scene = new THREE.Scene()

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

//light
const ambientLight=new THREE.AmbientLight(0x86cdff,0.2)
scene.add(ambientLight)

const directionalLight=new THREE.DirectionalLight(0x86cdff,1)
directionalLight.position.set(4,5,-2)
scene.add(directionalLight)

const bhoot1=new THREE.PointLight(0xff0000,2,3)
const bhoot2=new THREE.PointLight(0xffff00,2,3)
const bhoot3=new THREE.PointLight(0x00ffff,2,3)
scene.add(bhoot1,bhoot2,bhoot3)

const bulb=new THREE.PointLight(0xff7d46, 7, 2, Math.PI / 5, 0.4, 1)

//textures
const textureloader=new THREE.TextureLoader()

const flooralpha=textureloader.load('/textures/ground/alpha.jpg')
const floorcolor=textureloader.load('/textures/ground/brown_mud_leaves_01_diff_1k.jpg')
const floorarm=textureloader.load('/textures/ground/brown_mud_leaves_01_arm_1k.jpg')
const floordisplacment=textureloader.load('/textures/ground/brown_mud_leaves_01_disp_1k.jpg')
const floornormal=textureloader.load('/textures/ground/brown_mud_leaves_01_nor_gl_1k.jpg')
floorcolor.colorSpace=THREE.SRGBColorSpace

const wallcolor=textureloader.load('textures/wall/mossy_brick_diff_1k.jpg')
const wallarm=textureloader.load('/textures/wall/mossy_brick_arm_1k.jpg')
const walldisplacment=textureloader.load('/textures/wall/mossy_brick_disp_1k.jpg')
const wallnormal=textureloader.load('/textures/wall/mossy_brick_nor_gl_1k.jpg')
wallcolor.colorSpace=THREE.SRGBColorSpace

const roofcolor=textureloader.load('/textures/roof/ceramic_roof_01_diff_1k.jpg')
const roofarm=textureloader.load('/textures/roof/ceramic_roof_01_arm_1k.jpg')
const roofdisplacment=textureloader.load('/textures/roof/ceramic_roof_01_disp_1k.jpg')
const roofnormal=textureloader.load('/textures/roof/ceramic_roof_01_nor_gl_1k.jpg')
roofcolor.colorSpace=THREE.SRGBColorSpace

const gravecolor=textureloader.load('/textures/grave/leaves_forest_ground_diff_1k.jpg')
const gravearm=textureloader.load('/textures/grave/leaves_forest_ground_arm_1k.jpg')
const gravedisplacment=textureloader.load('/textures/grave/leaves_forest_ground_disp_1k.jpg')
const gravenormal=textureloader.load('/textures/grave/leaves_forest_ground_nor_gl_1k.jpg')
gravecolor.colorSpace=THREE.SRGBColorSpace

const deadwallcolor=textureloader.load('/textures/deadwall/plastered_stone_wall_diff_1k.jpg')
const deadwallarm=textureloader.load('/textures/deadwall/plastered_stone_wall_arm_1k.jpg')
const deadwalldisplacment=textureloader.load('/textures/deadwall/plastered_stone_wall_disp_1k.jpg')
const deadwallnormal=textureloader.load('/textures/deadwall/plastered_stone_wall_nor_gl_1k.jpg')
deadwallcolor.colorSpace=THREE.SRGBColorSpace

const doorcolor=textureloader.load('/textures/door/Door_Wood_001_basecolor.jpg')
const doorao=textureloader.load('/textures/door/Door_Wood_001_ambientOcclusion.jpg')
const doordisplacment=textureloader.load('/textures/door/Door_Wood_001_height.png')
const doornormal=textureloader.load('/textures/door/Door_Wood_001_normal.jpg')
const doorrough=textureloader.load('/textures/door/Door_Wood_001_roughness.jpg')
const doormetal=textureloader.load('/textures/door/Door_Wood_001_metallic.jpg')
const dooralpha=textureloader.load('/textures/door/Door_Wood_001_opacity.jpg')
doorcolor.colorSpace=THREE.SRGBColorSpace

roofcolor.repeat.set(6, 1);
roofarm.repeat.set(6, 1);
roofdisplacment.repeat.set(6, 1);
roofnormal.repeat.set(6, 1);

roofcolor.wrapS=THREE.RepeatWrapping
roofnormal.wrapS=THREE.RepeatWrapping
roofdisplacment.wrapS=THREE.RepeatWrapping
roofarm.wrapS=THREE.RepeatWrapping

floorcolor.repeat.set(6, 6);
floorarm.repeat.set(6, 6);
floordisplacment.repeat.set(6, 6);
floornormal.repeat.set(6, 6);

floorcolor.wrapS=THREE.RepeatWrapping
floornormal.wrapS=THREE.RepeatWrapping
floordisplacment.wrapS=THREE.RepeatWrapping
floorarm.wrapS=THREE.RepeatWrapping
floorcolor.wrapT=THREE.RepeatWrapping
floornormal.wrapT=THREE.RepeatWrapping
floordisplacment.wrapT=THREE.RepeatWrapping
floorarm.wrapT=THREE.RepeatWrapping

//object
const ground= new THREE.Mesh(
    new THREE.PlaneGeometry(10,10,100,100),
    new THREE.MeshStandardMaterial({
        map:floorcolor,
        transparent:true,
        aoMap:floorarm,
        roughnessMap:floorarm,
        metalnessMap:floorarm,
        normalMap:floornormal,
        alphaMap:flooralpha,
        displacementMap:floordisplacment,
        displacementScale:0.05,
        displacementBias:0.02,
    })
)
ground.rotation.x=-(Math.PI *0.5)
ground.receiveShadow=true
scene.add(ground)

const house= new THREE.Group()
scene.add(house)

//sky
const sky=new Sky()
sky.scale.setScalar(4500) // ✅ fixed line (instead of sky.position.set)
scene.add(sky)

sky.material.uniforms['turbidity'].value = 10
sky.material.uniforms['rayleigh'].value = 3
sky.material.uniforms['mieCoefficient'].value = 0.1
sky.material.uniforms['mieDirectionalG'].value = 0.95
sky.material.uniforms['sunPosition'].value.set(0.3, -0.038, -0.95)

// fog
const fog=new THREE.FogExp2(0x03343f,0.1)
scene.fog=fog

// bulb.position.set(0,1.3)
// bulb.position.y=1.4
// bulb.position.z=1.18
bulb.position.set(0, 1.3, 1.1)
// bulb.target.position.set(0, 0, 1.05)
house.add(bulb)

const bricks=new THREE.Mesh(
    new THREE.BoxGeometry(2,1.5,2),
    new THREE.MeshStandardMaterial({
        map:wallcolor,
        transparent:true,
        aoMap:wallarm,
        roughnessMap:wallarm,
        metalnessMap:wallarm,
        normalMap:wallnormal,
        displacementMap:walldisplacment,
        displacementScale:0.0004
    })
)
bricks.position.set(0,0.75,0)
house.add(bricks)

const roof= new THREE.Mesh(
    new THREE.ConeGeometry(1.8,0.7,4),
    new THREE.MeshStandardMaterial({
        map:roofcolor,
        transparent:true,
        aoMap:roofarm,
        roughnessMap:roofarm,
        metalnessMap:roofarm,
        normalMap:roofnormal,
    })
)
roof.position.y=1.5+0.2
roof.rotation.y=Math.PI*0.25
house.add(roof)

const door=new THREE.Mesh(
    new THREE.BoxGeometry(1,1.1,0.05),
    new THREE.MeshStandardMaterial({
        map:doorcolor,
        transparent:true,
        alphaMap:dooralpha,
        aoMap:doorao,
        normalMap:doornormal,
        roughnessMap:doorrough,
        roughness:0.2,
        metalnessMap:doormetal,
        displacementMap:doordisplacment,
        displacementScale:0.01
    })
)
door.position.z=1-0.024
door.position.y=0.55
house.add(door)

const gravematerial=new THREE.MeshStandardMaterial({
    color:0x6Bbf23,
    map:gravecolor,
    transparent:true,
    aoMap:gravearm,
    roughnessMap:gravearm,
    metalnessMap:gravearm,
    normalMap:gravenormal,
})

const grass1=new THREE.Mesh(new THREE.SphereGeometry(0.28), gravematerial)
grass1.position.set(0.7,0,1.1)
grass1.rotation.x=-Math.PI *0.25

const grass2=new THREE.Mesh(new THREE.SphereGeometry(0.29), gravematerial)
grass2.position.set(-0.5,0,1.1)
grass2.rotation.x=-Math.PI *0.25

const grass3=new THREE.Mesh(new THREE.SphereGeometry(0.1), gravematerial)
grass3.position.set(0.5,0,1.4)
grass3.rotation.x=-Math.PI *0.25

house.add(grass1,grass2,grass3)

//shadow
bricks.castShadow = true
door.castShadow = true
grass1.castShadow = true
grass2.castShadow = true
grass3.castShadow = true
bulb.castShadow=true
directionalLight.castShadow=true
directionalLight.shadow.mapSize.width = 256
directionalLight.shadow.mapSize.height = 256
directionalLight.shadow.camera.top = 8
directionalLight.shadow.camera.right = 8
directionalLight.shadow.camera.bottom = - 8
directionalLight.shadow.camera.left = - 8
directionalLight.shadow.camera.near = 1
directionalLight.shadow.camera.far = 20

bhoot1.castShadow=true
bhoot2.castShadow=true
bhoot3.castShadow=true
bulb.shadow.mapSize.height=256
bulb.shadow.mapSize.width=256
bulb.shadow.camera.far=6

bhoot3.shadow.mapSize.height=256
bhoot3.shadow.mapSize.width=256
bhoot3.shadow.camera.far=6
bhoot2.shadow.mapSize.height=256
bhoot2.shadow.mapSize.width=256
bhoot2.shadow.camera.far=6
bhoot1.shadow.mapSize.height=256
bhoot1.shadow.mapSize.width=256
bhoot1.shadow.camera.far=6

const deadseeds=new THREE.Group()
for(let i=0;i<=30;i++){
    const deadwall=new THREE.Mesh(
        new THREE.BoxGeometry(0.45,0.55,0.15),
        new THREE.MeshStandardMaterial({
            map:deadwallcolor,
            transparent:true,
            aoMap:deadwallarm,
            roughnessMap:deadwallarm,
            metalnessMap:deadwallarm,
            normalMap:deadwallnormal,
        })
    )
    const angle = Math.random() * Math.PI * 2;
    const radius = 2+ Math.random() * 2.3;
    deadwall.position.x = Math.cos(angle) * radius;
    deadwall.position.z = Math.sin(angle) * radius;
    deadwall.position.y=0.25
    deadwall.rotation.y=(Math.random()-0.5)*0.4
    deadwall.rotation.z=(Math.random()-0.5)*0.4
    deadwall.castShadow=true
    deadwall.receiveShadow=true
    deadseeds.add(deadwall)
}
scene.add(deadseeds)

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)

const renderer=new THREE.WebGLRenderer({canvas})
renderer.setSize(sizes.width,sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
renderer.shadowMap.enabled=true
renderer.shadowMap.type=THREE.PCFSoftShadowMap
// renderer.setClearColor(0x323249)

const controler=new OrbitControls(camera,renderer.domElement)
controler.enableDamping=true
controler.dampingFactor=0.5

window.addEventListener('resize',()=>{
    sizes.height=window.innerHeight
    sizes.width=window.innerWidth
    camera.aspect=sizes.width/sizes.height
    camera.updateProjectionMatrix()
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

const clock=new THREE.Clock()
const tick =()=>{
    let elapsedTime= clock.getElapsedTime()

    const angle=elapsedTime*0.45
    bhoot1.position.x=Math.cos(angle)*3
    bhoot1.position.z=Math.sin(angle)*2.5
    bhoot1.position.y=Math.sin(elapsedTime*2)

    const angle2=-elapsedTime*0.3
    bhoot2.position.x=Math.cos(angle2)*2.5
    bhoot2.position.z=Math.sin(angle2)*4
    bhoot2.position.y=Math.sin(elapsedTime*2)+Math.sin(elapsedTime*2)

    const angle3=elapsedTime*0.2
    bhoot3.position.x=Math.cos(angle3)*(3+Math.sin(elapsedTime*0.2))
    bhoot3.position.z=Math.sin(angle3)*(3+Math.sin(elapsedTime*0.3))
    bhoot3.position.y=Math.sin(elapsedTime*2)

    controler.update()
    renderer.render(scene,camera)
    requestAnimationFrame(tick)
}
tick()
