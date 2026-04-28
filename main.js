import * as THREE from 'three';

const scene = new THREE.Scene();

/**
 * Camera
 * 4 attributes: 
 * field of view (FOV)
 * aspect ratio
 * near
 * far
 * (wherever you are) 
 */

const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );

document.body.appendChild( renderer.domElement );

/**
 * BoxGeometry
 * object
 * contains points (vertices) and fill (faces)
 */

const geometry = new THREE.BoxGeometry( 1, 1, 1 );

/**
 * Materials
 * take an object of props
 */

const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );

/**
 * Mesh
 * object
 * takes a geometry
 * applies a material
 * inserted into the scene 
 */

const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

camera.position.z = 5;

/**
 * Render the scene
 * causes the renderer to draw the scene every time the screen is refreshed
 * (typically every 60 seconds)
 */

function animate( time ) {
	cube.rotation.x = time / 2000;
	cube.rotation.y = time / 1000;
	renderer.render( scene, camera );
}
renderer.setAnimationLoop( animate );