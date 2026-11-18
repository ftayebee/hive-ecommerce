/**
 * Named three.js re-exports used by the hero scene. Importing through this module
 * (instead of `import * as THREE`) lets the bundler tree-shake unused classes.
 */
export {
  WebGLRenderer, Scene, Fog, PerspectiveCamera, Vector2, Vector3, Matrix4, Color, Plane, Raycaster,
  CylinderGeometry, SphereGeometry, BufferGeometry, InstancedBufferAttribute, DynamicDrawUsage,
  MeshStandardMaterial, MeshBasicMaterial, LineBasicMaterial, InstancedMesh, Mesh, Line,
  AmbientLight, DirectionalLight, PointLight,
} from 'three'
