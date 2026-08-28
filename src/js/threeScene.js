import * as THREE from 'three';

class ThreeEditorialUniverse {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;

    this.sculptureGroup = null;
    this.innerMesh = null;
    this.outerMesh = null;
    this.rings = [];
    this.inkParticles = null;

    this.mouseX = 0;
    this.mouseY = 0;
    this.targetMouseX = 0;
    this.targetMouseY = 0;
    this.scrollY = 0;
    this.clock = new THREE.Clock();

    this.init();
  }

  init() {
    this.scene = new THREE.Scene();

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    this.camera.position.set(0, 0, 16);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.buildSculpture();
    this.buildInkParticles();
    this.bindEvents();
    this.animate();
  }

  buildSculpture() {
    this.sculptureGroup = new THREE.Group();

    // Charcoal Ink Polyhedral Core (Dodecahedron & Icosahedron)
    const innerGeo = new THREE.DodecahedronGeometry(2.4);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x1A1A1A,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });
    this.innerMesh = new THREE.Mesh(innerGeo, innerMat);
    this.sculptureGroup.add(this.innerMesh);

    // Outer Terracotta Wireframe Cage
    const outerGeo = new THREE.IcosahedronGeometry(3.6, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xC86B5E,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    this.outerMesh = new THREE.Mesh(outerGeo, outerMat);
    this.sculptureGroup.add(this.outerMesh);

    // Orbital Gyroscope Rings (Architectural Drafting Rings)
    const ringRadii = [4.5, 5.3, 6.0];
    const ringTilts = [
      { x: 0.9, y: 0.2, z: 0.1 },
      { x: -0.5, y: 0.8, z: 0.3 },
      { x: 0.3, y: -0.6, z: 0.9 }
    ];

    this.rings = [];
    ringRadii.forEach((radius, i) => {
      const ringGeo = new THREE.TorusGeometry(radius, 0.02, 16, 100);
      const ringMat = new THREE.MeshBasicMaterial({
        color: i === 1 ? 0xC86B5E : 0x1A1A1A,
        transparent: true,
        opacity: 0.22
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.set(ringTilts[i].x, ringTilts[i].y, ringTilts[i].z);
      this.sculptureGroup.add(ringMesh);
      this.rings.push(ringMesh);
    });

    // Position subtly to the right side of the screen
    if (window.innerWidth > 900) {
      this.sculptureGroup.position.set(4.8, 0.4, 0);
    } else {
      this.sculptureGroup.position.set(0, 1.2, -3);
    }

    this.scene.add(this.sculptureGroup);
  }

  buildInkParticles() {
    const particleCount = 450;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cCharcoal = new THREE.Color(0x1A1A1A);
    const cTerracotta = new THREE.Color(0xC86B5E);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 45;
      positions[i + 1] = (Math.random() - 0.5) * 45;
      positions[i + 2] = (Math.random() - 0.5) * 35;

      const clr = Math.random() > 0.3 ? cCharcoal : cTerracotta;
      colors[i] = clr.r;
      colors[i + 1] = clr.g;
      colors[i + 2] = clr.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.22
    });

    this.inkParticles = new THREE.Points(geometry, material);
    this.scene.add(this.inkParticles);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.onResize());

    window.addEventListener('mousemove', (e) => {
      this.targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      this.targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    window.addEventListener('scroll', () => {
      this.scrollY = window.scrollY;
    }, { passive: true });
  }

  onResize() {
    if (!this.camera || !this.renderer) return;

    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    if (this.sculptureGroup) {
      if (window.innerWidth > 900) {
        this.sculptureGroup.position.set(4.8, 0.4, 0);
      } else {
        this.sculptureGroup.position.set(0, 1.2, -3);
      }
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const delta = this.clock.getDelta();

    // Lerp mouse
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.04;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.04;

    if (this.sculptureGroup) {
      this.sculptureGroup.rotation.y += 0.22 * delta;
      this.sculptureGroup.rotation.x += 0.12 * delta;

      this.sculptureGroup.rotation.x += this.mouseY * 0.004;
      this.sculptureGroup.rotation.y += this.mouseX * 0.004;

      if (this.outerMesh) {
        this.outerMesh.rotation.y -= 0.35 * delta;
        this.outerMesh.rotation.z += 0.15 * delta;
      }

      this.rings.forEach((ring, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        ring.rotation.z += (0.2 + idx * 0.1) * delta * dir;
      });
    }

    if (this.inkParticles) {
      this.inkParticles.rotation.y = this.mouseX * 0.05 + (this.scrollY * 0.0001);
      this.inkParticles.rotation.x = -this.mouseY * 0.05;
    }

    const scrollProgress = this.scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1);
    this.camera.position.y = -scrollProgress * 5;
    this.camera.position.z = 16 - scrollProgress * 3;
    this.camera.lookAt(0, -scrollProgress * 3, 0);

    this.renderer.render(this.scene, this.camera);
  }
}

export default ThreeEditorialUniverse;
