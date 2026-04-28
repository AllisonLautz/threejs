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

const camera = new THREE.PerspectiveCamera( 45, window.innerWidth / window.innerHeight, 1, 500 );
camera.position.set( 0, 0, 100 );
camera.lookAt( 0, 0, 0 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );

document.body.appendChild( renderer.domElement );

/**
 * Material
 * line
 */
const material = new THREE.LineBasicMaterial( { color: 0x0000ff } );

/** Geometry
 * with some vertices
 */

const points = [];
points.push( new THREE.Vector3( - 10, 0, 0 ) ); // x, y, x axes, I'm sure.
points.push( new THREE.Vector3( 0, 10, 0 ) );
points.push( new THREE.Vector3( 10, 0, 0 ) );

const geometry = new THREE.BufferGeometry().setFromPoints( points );

/**
 * Line
 * instead of Mesh, I guess.
 */
const line = new THREE.Line( geometry, material );

/**
 * Add to scene
 */
scene.add( line );

/** 
 * Render
 */
renderer.render( scene, camera );
