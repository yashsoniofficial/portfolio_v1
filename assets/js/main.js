/* Yash Soni portfolio: Cell 01 background scene + page behaviour.
   three.js r158 is loaded before this file (assets/js/three.min.js). */
(function () {
  'use strict';

  const PROJECTS = [
   {
    "n": "01",
    "img": "assets/img/project_print.jpg",
    "title": "Adaptive Free-form 3D-Printing Cobot",
    "sub": "ABB CRB 15000",
    "tags": [
     "ABB Cobot",
     "MATLAB/Simulink",
     "ROS2 · RL"
    ],
    "full": "Integrated an ABB CRB 15000 cobot with a custom extrusion tool and multi-sensor feedback for adaptive on-site 3D printing. Autonomous motion planning and real-time control in MATLAB/Simulink with ROS2 hit <2% deposition variance; multi-objective reinforcement learning handled live obstacle avoidance at 95% accuracy, with a 35% gain in print-path precision."
   },
   {
    "n": "02",
    "img": "assets/img/project_qc.jpg",
    "title": "Automated Assembly Cell with Vision QC",
    "sub": "ABB + PLC",
    "tags": [
     "ABB RobotStudio",
     "OpenCV",
     "PLC · EtherNet/IP"
    ],
    "full": "A PLC-integrated robotic assembly cell with an ABB controller and OpenCV vision inspection for real-time quality correction on a live line. Configured digital/analog I/O and EtherNet/IP for synchronized conveyor and robot control — a production-ready cell validated through commissioning and cycle testing."
   },
   {
    "n": "03",
    "img": "assets/img/project2.jpg",
    "title": "Zone-Following Roverbot",
    "sub": "SLAM + DATMO",
    "tags": [
     "SLAM",
     "DATMO",
     "Python · C++"
    ],
    "full": "An autonomous guide rover using SLAM and detection & tracking of moving objects (DATMO) for real-time mapping at ~95% lower cost than alternatives. A working prototype needing minimal training, navigating and tracking with >90% accuracy and voice-based user alerts."
   },
   {
    "n": "04",
    "img": "assets/img/project1.jpg",
    "title": "UR5e Arm, Reinforcement Learning",
    "sub": "PPO · CMDP",
    "tags": [
     "PPO",
     "CMDP",
     "CoppeliaSim"
    ],
    "full": "An RL framework for trajectory planning of a UR5e arm in dynamic, constrained environments — combining Proximal Policy Optimization, Constrained MDPs and Fuzzy Movement Primitives for smooth, collision-free motion around moving obstacles."
   },
   {
    "n": "05",
    "img": "assets/img/project3.jpg",
    "title": "ABU Robocon 2021",
    "sub": "All-India Rank 16 / 100+",
    "tags": [
     "CAD",
     "Pneumatics",
     "PID"
    ],
    "full": "Designed and built a pair of semi-autonomous robots to throw and pick arrows in competition — PID-based trajectory correction and pneumatic pick-and-throw mechanisms. Led subsystem integration across a 50-member interdisciplinary team to an All-India rank of 16 out of 100+ teams."
   },
   {
    "n": "06",
    "img": "assets/img/project4.jpg",
    "title": "PID Line-Follower Robot",
    "sub": "1st place",
    "tags": [
     "PID",
     "Embedded",
     "1st place"
    ],
    "full": "An autonomous line follower on Arduino UNO with an IR sensor array and DC motors, tuned with PID for speed and stability. Took first place in a local competition."
   },
   {
    "n": "07",
    "img": "assets/img/project5.jpg",
    "title": "Drone Flag Hoisting",
    "sub": "Club President",
    "tags": [
     "Aerial",
     "Payload",
     "Control"
    ],
    "full": "As Club President, led the design and integration of a custom drone for mid-flight flag deployment — fabrication, payload optimization and an RC release mechanism across prototype and final builds."
   },
   {
    "n": "08",
    "img": "assets/img/project6.jpg",
    "title": "Universal Coupling Test Rig",
    "sub": "DAQ automation",
    "tags": [
     "MPU6050",
     "Bluetooth",
     "DAQ"
    ],
    "full": "Automated a universal-joint lab experiment — MPU6050 + Arduino data acquisition, HC-05 wireless master/slave and I2C multiplexing for simultaneous, error-free angular-frequency and torque readings."
   },
   {
    "n": "09",
    "img": "assets/img/project7.jpg",
    "title": "2-Rotor Torsional Vibration Rig",
    "sub": "ESP32 + Firebase",
    "tags": [
     "ESP32",
     "Firebase",
     "Web"
    ],
    "full": "A test rig to study torsional vibration in rotating shafts — Arduino/ESP32 with MPU6050, data logged to Firebase over Wi-Fi and driven through a custom web interface for remote testing."
   },
   {
    "n": "10",
    "img": "assets/img/project8.jpg",
    "title": "Self-Balancing PID Robot",
    "sub": "IMU + PID",
    "tags": [
     "IMU",
     "PID",
     "Controls"
    ],
    "full": "A two-wheeled self-balancing robot on Arduino + L298N + MPU6050 IMU with hand-tuned PID — a ground-up study of feedback control and stability on constrained hardware."
   }
  ];

  // ---------- 3D robot cell ----------
  function createArmScene(THREE, canvas, hooks) {
    const W = () => canvas.clientWidth || window.innerWidth, H = () => canvas.clientHeight || window.innerHeight;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 1.75));
    renderer.setSize(W(), H(), false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const BG = 0x0a0c0f, CY = 0x35e0e6, AMBER = 0xffb547;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(BG);
    scene.fog = new THREE.Fog(BG, 9, 22);
    const camera = new THREE.PerspectiveCamera(38, W() / H(), 0.1, 80);

    scene.add(new THREE.HemisphereLight(0x9fb7c9, 0x0a0c0f, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(-4, 8, 5); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 25 });
    scene.add(key);
    const rim = new THREE.PointLight(CY, 40, 12, 2); rim.position.set(3.5, 3, -2.5); scene.add(rim);
    const flash = new THREE.PointLight(AMBER, 0, 6, 2); scene.add(flash);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: 0x0d1116, roughness: 0.9, metalness: 0.1 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const grid = new THREE.GridHelper(40, 80, CY, 0x1e2a33);
    grid.material.transparent = true; grid.material.opacity = 0.22; grid.position.y = 0.002; scene.add(grid);

    const rig = new THREE.Group(); scene.add(rig);
    const shell = new THREE.MeshStandardMaterial({ color: 0xe9edf1, roughness: 0.38, metalness: 0.15 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x1b2128, roughness: 0.55, metalness: 0.6 });
    const glow = new THREE.MeshStandardMaterial({ color: CY, emissive: CY, emissiveIntensity: 1.6, roughness: 0.4 });
    const mk = (g, m, parent, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o; };
    const ring = (r, parent, y, axis) => { const t = mk(new THREE.TorusGeometry(r, 0.025, 8, 48), glow, parent, 0, y, 0); if (axis === 'z') t.rotation.set(0, 0, 0); else t.rotation.x = Math.PI / 2; t.castShadow = false; return t; };

    // base + J1
    mk(new THREE.CylinderGeometry(0.62, 0.7, 0.3, 40), dark, rig, 0, 0.15, 0);
    const j1 = new THREE.Group(); j1.position.y = 0.3; rig.add(j1);
    mk(new THREE.CylinderGeometry(0.46, 0.5, 0.42, 40), shell, j1, 0, 0.21, 0);
    ring(0.5, j1, 0.03);
    mk(new THREE.BoxGeometry(0.5, 0.5, 0.62), shell, j1, 0, 0.62, 0);
    // J2 shoulder
    const H0 = 0.95, L1 = 1.55, L2 = 1.35, LT = 0.42;
    const j2 = new THREE.Group(); j2.position.y = H0 - 0.3; j1.add(j2);
    const cap = mk(new THREE.CylinderGeometry(0.3, 0.3, 0.74, 32), dark, j2); cap.rotation.x = Math.PI / 2;
    ring(0.31, j2, 0, 'z').position.z = 0.37;
    mk(new THREE.BoxGeometry(0.34, L1, 0.36), shell, j2, 0, L1 / 2, 0);
    // J3 elbow
    const j3 = new THREE.Group(); j3.position.y = L1; j2.add(j3);
    const ecap = mk(new THREE.CylinderGeometry(0.24, 0.24, 0.6, 32), dark, j3); ecap.rotation.x = Math.PI / 2;
    ring(0.25, j3, 0, 'z').position.z = 0.3;
    mk(new THREE.CylinderGeometry(0.15, 0.2, L2, 24), shell, j3, 0, L2 / 2, 0);
    // J5 wrist pitch + J6 roll + tool
    const j5 = new THREE.Group(); j5.position.y = L2; j3.add(j5);
    const wcap = mk(new THREE.SphereGeometry(0.17, 24, 16), dark, j5);
    const j6 = new THREE.Group(); j5.add(j6);
    mk(new THREE.CylinderGeometry(0.11, 0.13, 0.18, 24), shell, j6, 0, 0.12, 0);
    ring(0.12, j6, 0.22);
    const torch = mk(new THREE.CylinderGeometry(0.035, 0.06, LT - 0.2, 16), dark, j6, 0, 0.32, 0);
    const fA = mk(new THREE.BoxGeometry(0.05, 0.18, 0.12), dark, j6, -0.09, 0.3, 0);
    const fB = mk(new THREE.BoxGeometry(0.05, 0.18, 0.12), dark, j6, 0.09, 0.3, 0);
    const tipMark = new THREE.Object3D(); tipMark.position.y = LT; j6.add(tipMark);

    // reticle + laser
    const ret = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.26, 48), new THREE.MeshBasicMaterial({ color: CY, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
    ret.rotation.x = -Math.PI / 2; ret.position.y = 0.01; scene.add(ret);
    const ret2 = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.05, 24), ret.material); ret2.rotation.x = -Math.PI / 2; ret2.position.y = 0.011; scene.add(ret2);
    const laserGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    const laser = new THREE.Line(laserGeo, new THREE.LineBasicMaterial({ color: CY, transparent: true, opacity: 0.55 })); laser.frustumCulled = false; scene.add(laser);

    // workspace envelope, scan line, dust
    const env = new THREE.Mesh(new THREE.RingGeometry(2.86, 2.9, 96), new THREE.MeshBasicMaterial({ color: CY, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
    env.rotation.x = -Math.PI / 2; env.position.y = 0.004; rig.add(env);
    const env2 = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.015, 64), env.material); env2.rotation.x = -Math.PI / 2; env2.position.y = 0.004; rig.add(env2);
    for (let i = 0; i < 24; i++) { const tk = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.18), env.material); const a = i / 24 * Math.PI * 2; tk.rotation.set(-Math.PI / 2, 0, -a); tk.position.set(Math.cos(a) * 3.05, 0.004, Math.sin(a) * 3.05); rig.add(tk); }
    const scan = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.05), new THREE.MeshBasicMaterial({ color: CY, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    scan.rotation.x = -Math.PI / 2; scan.position.y = 0.006; scene.add(scan);
    const ND = 500, dp = new Float32Array(ND * 3);
    for (let i = 0; i < ND; i++) { dp[i * 3] = (Math.random() - 0.5) * 18; dp[i * 3 + 1] = Math.random() * 6; dp[i * 3 + 2] = (Math.random() - 0.5) * 14; }
    const dustGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dp, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0x7fe9ee, size: 0.025, transparent: true, opacity: 0.45, depthWrite: false })); scene.add(dust);

    // crate for the auto routine
    const crate = mk(new THREE.BoxGeometry(0.34, 0.34, 0.34), new THREE.MeshStandardMaterial({ color: 0xffb547, roughness: 0.6 }), scene);
    const padA = new THREE.Vector3(-1.1, 0, 1.0), padB = new THREE.Vector3(1.3, 0, 0.9);
    [padA, padB].forEach(p => { const pad = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.33, 4, 1), new THREE.MeshBasicMaterial({ color: 0x3a4652, side: THREE.DoubleSide })); pad.rotation.set(-Math.PI / 2, 0, Math.PI / 4); pad.position.set(p.x, 0.006, p.z); rig.add(pad); });
    crate.position.set(padA.x, 0.17, padA.z);

    // sparks
    const NS = 260, sp = new Float32Array(NS * 3), sv = new Float32Array(NS * 3), sl = new Float32Array(NS);
    const sparkGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: AMBER, size: 0.08, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false }));
    for (let i = 0; i < NS; i++) sp[i * 3 + 1] = -99;
    sparks.frustumCulled = false;
    scene.add(sparks);
    let sparkHead = 0;
    const burst = (p, n) => { for (let k = 0; k < n; k++) { const i = (sparkHead++) % NS; sp[i * 3] = p.x; sp[i * 3 + 1] = p.y; sp[i * 3 + 2] = p.z; const a = Math.random() * Math.PI * 2, s = 1.5 + Math.random() * 3.5; sv[i * 3] = Math.cos(a) * s * 0.6; sv[i * 3 + 1] = Math.random() * 3; sv[i * 3 + 2] = Math.sin(a) * s * 0.6; sl[i] = 0.6 + Math.random() * 0.8; } flash.intensity = 30; flash.position.copy(p); };

    // state
    const q = { j1: 0.6, a1: 0.3, a2: 1.2, a3: 0, j6: 0 }, qt = { ...q };
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(), hit = new THREE.Vector3();
    const goal = new THREE.Vector3(0.6, 1.0, 1.0), tipW = new THREE.Vector3(), baseW = new THREE.Vector3();
    let portrait = false, camDist = 6.9, lookY = 1.4;
    let mode = 'AUTO', lastMove = -1e9, t0 = performance.now(), last = t0, welds = 0, scrollP = 0, shake = 0, running = true, raf = 0;
    let carry = false, phase = 0, phaseT = 0;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const layout = () => {
      const w = W(), h = H(), asp = w / h;
      renderer.setSize(w, h, false); camera.aspect = asp;
      portrait = asp < 1.1;
      rig.position.set(portrait ? 1.1 : 2.05, 0, portrait ? -0.6 : 0);
      camDist = portrait ? 11.5 : 6.9; lookY = portrait ? 2.9 : 1.4;
      camera.updateProjectionMatrix();
      if (!carry) crate.position.set(padA.x + rig.position.x, 0.17, padA.z + rig.position.z);
    };
    const solve = (target) => {
      rig.updateMatrixWorld(); baseW.setFromMatrixPosition(rig.matrixWorld);
      const lx = target.x - baseW.x, lz = target.z - baseW.z;
      let r = Math.hypot(lx, lz), hh = target.y + LT - H0;
      qt.j1 = Math.atan2(-lz, lx);
      let d = Math.hypot(r, hh); const dmax = L1 + L2 - 0.03, dmin = 0.6;
      if (d > dmax) { r *= dmax / d; hh *= dmax / d; d = dmax; }
      if (d < dmin) { r = Math.max(r, 0.3); d = Math.hypot(r, hh); }
      const phi = Math.atan2(r, hh);
      const beta = Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
      const elbow = Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2))));
      qt.a1 = phi - beta; qt.a2 = Math.PI - elbow; qt.a3 = Math.PI - (qt.a1 + qt.a2);
    };
    const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    const autoTarget = (dt) => {
      // pick & place loop: 0 above A,1 down A,2 grip,3 up,4 above B,5 down B,6 release,7 up
      const src = padA, dst = padB;
      phaseT += dt;
      const P = [[src, 1.2], [src, 0.34], [src, 0.34], [src, 1.2], [dst, 1.2], [dst, 0.34], [dst, 0.34], [dst, 1.2]];
      const dur = [1.4, 0.8, 0.35, 0.8, 1.6, 0.8, 0.35, 0.8];
      const cur = P[phase]; goal.set(cur[0].x + rig.position.x, cur[1], cur[0].z + rig.position.z);
      if (phaseT > dur[phase]) {
        phaseT = 0;
        if (phase === 2) carry = true;
        if (phase === 6) { carry = false; crate.position.set(dst.x + rig.position.x, 0.17, dst.z + rig.position.z); burst(new THREE.Vector3(crate.position.x, 0.02, crate.position.z), 18); }
        phase++;
        if (phase > 7) { phase = 0; const tmp = padA.clone(); padA.copy(padB); padB.copy(tmp); }
      }
    };

    const api = {
      pointer(cx, cy) {
        const rect = canvas.getBoundingClientRect();
        ndc.set(((cx - rect.left) / rect.width) * 2 - 1, -((cy - rect.top) / rect.height) * 2 + 1);
        lastMove = performance.now(); mode = 'TRACK';
      },
      click() { tipMark.getWorldPosition(tipW); burst(tipW, 110); welds++; shake = reduce ? 0 : 0.12; },
      scroll(p) { scrollP = p; },
      resize: layout,
      stop() { running = false; cancelAnimationFrame(raf); },
      start() { if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(tick); } },
      dispose() { api.stop(); renderer.dispose(); },
    };

    let hudT = 0;
    function tick(now) {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
      if (now - lastMove > 3500 && mode === 'TRACK') { mode = 'AUTO'; }
      // camera
      const az = -0.42 + scrollP * 1.3, dist = camDist + scrollP * 1.4, el = (portrait ? 3.2 : 2.5) - scrollP * 0.5;
      camera.position.set(Math.sin(az) * dist + rig.position.x * 0.35, el, Math.cos(az) * dist);
      camera.lookAt(rig.position.x * 0.35, lookY, 0);
      if (shake > 0) { camera.position.x += (Math.random() - 0.5) * shake; camera.position.y += (Math.random() - 0.5) * shake; shake *= 0.86; if (shake < 0.002) shake = 0; }
      camera.updateMatrixWorld();
      // goal
      if (mode === 'TRACK') {
        ray.setFromCamera(ndc, camera);
        const n = new THREE.Vector3().subVectors(camera.position, rig.position).setY(0).normalize();
        plane.setFromNormalAndCoplanarPoint(n, rig.position.clone().addScaledVector(n, 0.9));
        if (ray.ray.intersectPlane(plane, hit)) { goal.copy(hit); goal.y = Math.max(0.3, Math.min(goal.y, 3.2)); }
      } else autoTarget(dt);
      solve(goal);
      const k = 1 - Math.exp(-dt * (mode === 'TRACK' ? 7 : 4.5));
      q.j1 += wrap(qt.j1 - q.j1) * k; q.a1 += (qt.a1 - q.a1) * k; q.a2 += (qt.a2 - q.a2) * k; q.a3 += (qt.a3 - q.a3) * k;
      q.j6 += dt * (mode === 'TRACK' ? 2.4 : 0.6);
      j1.rotation.y = q.j1; j2.rotation.z = -q.a1; j3.rotation.z = -q.a2; j5.rotation.z = -q.a3; j6.rotation.y = q.j6;
      const grip = carry ? 0.07 : 0.1; fA.position.x += (-grip - fA.position.x) * 0.2; fB.position.x += (grip - fB.position.x) * 0.2;
      rig.updateMatrixWorld(true);
      tipMark.getWorldPosition(tipW);
      if (carry) crate.position.set(tipW.x, tipW.y - 0.17, tipW.z);
      ret.position.x = ret2.position.x = tipW.x; ret.position.z = ret2.position.z = tipW.z;
      const s = 1 + Math.sin(t * 4) * 0.08; ret.scale.set(s, s, s);
      const lp = laserGeo.attributes.position.array; lp[0] = tipW.x; lp[1] = tipW.y; lp[2] = tipW.z; lp[3] = tipW.x; lp[4] = 0.01; lp[5] = tipW.z; laserGeo.attributes.position.needsUpdate = true;
      // sparks
      for (let i = 0; i < NS; i++) {
        if (sl[i] <= 0) continue;
        sl[i] -= dt; sv[i * 3 + 1] -= 9.8 * dt;
        sp[i * 3] += sv[i * 3] * dt; sp[i * 3 + 1] += sv[i * 3 + 1] * dt; sp[i * 3 + 2] += sv[i * 3 + 2] * dt;
        if (sp[i * 3 + 1] < 0.02) { sp[i * 3 + 1] = 0.02; sv[i * 3 + 1] *= -0.35; sv[i * 3] *= 0.6; sv[i * 3 + 2] *= 0.6; }
        if (sl[i] <= 0) sp[i * 3 + 1] = -99;
      }
      sparkGeo.attributes.position.needsUpdate = true;
      flash.intensity *= 0.86;
      rim.intensity = 34 + Math.sin(t * 1.3) * 8;
      scan.position.z = -9 + ((t * 2.2) % 16); scan.material.opacity = 0.45 * Math.min(1, (16 - ((t * 2.2) % 16)) / 3);
      dust.rotation.y = t * 0.02; dust.position.y = Math.sin(t * 0.3) * 0.1;
      env.rotation.z = t * 0.05;
      renderer.render(scene, camera);
      hudT += dt;
      if (hudT > 0.12 && hooks && hooks.hud) {
        hudT = 0;
        const deg = (r) => { const v = r * 180 / Math.PI; return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1).padStart(5, '0'); };
        hooks.hud({ mode: mode === 'TRACK' ? 'TRACKING CURSOR' : (carry ? 'AUTO · CARRYING' : 'AUTO · PICK & PLACE'), j1: deg(wrap(q.j1)), j2: deg(q.a1), j3: deg(q.a2), j5: deg(q.a3), j6: deg(wrap(q.j6)), x: tipW.x.toFixed(2), y: tipW.y.toFixed(2), z: tipW.z.toFixed(2), welds });
      }
    }
    layout();
    raf = requestAnimationFrame(tick);
    return api;
  }

  // ---------- HUD ----------
  const hudEls = {};
  ['mode', 'j1', 'j2', 'j3', 'j5', 'j6', 'welds', 'x', 'y', 'z'].forEach(function (k) { hudEls[k] = document.getElementById('hud-' + k); });
  function updateHud(d) {
    for (const k in hudEls) {
      const el = hudEls[k];
      if (!el || d[k] === undefined) continue;
      const v = String(d[k]);
      if (el.textContent !== v) el.textContent = v;
    }
  }

  // ---------- boot scene ----------
  const canvas = document.getElementById('bg');
  let ctrl = null;
  try {
    if (window.THREE && canvas) ctrl = createArmScene(window.THREE, canvas, { hud: updateHud });
  } catch (err) {
    console.warn('3D scene unavailable:', err);
  }
  if (!ctrl) {
    document.documentElement.classList.add('no-webgl');
    updateHud({ mode: 'OFFLINE' });
  }

  if (ctrl) {
    window.addEventListener('pointermove', function (e) { ctrl.pointer(e.clientX, e.clientY); }, { passive: true });
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a, button, dialog, input, textarea, select, label')) return;
      ctrl.pointer(e.clientX, e.clientY);
      ctrl.click();
    });
    const onScroll = function () {
      const d = document.documentElement;
      const max = Math.max(1, d.scrollHeight - window.innerHeight);
      ctrl.scroll(Math.min(1, window.scrollY / max));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { ctrl.resize(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) ctrl.stop(); else ctrl.start(); });
    onScroll();
  }

  // ---------- project detail ----------
  const dlg = document.getElementById('project');
  const $ = function (id) { return document.getElementById(id); };
  function openProject(i, push) {
    const p = PROJECTS[i];
    if (!p || !dlg) return;
    $('pd-img').src = p.img; $('pd-img').alt = p.title;
    $('pd-n').textContent = 'PROJECT ' + p.n + ' / ' + String(PROJECTS.length).padStart(2, '0');
    $('pd-sub').textContent = p.sub;
    $('pd-title').textContent = p.title;
    $('pd-desc').textContent = p.full;
    const tags = $('pd-tags');
    tags.textContent = '';
    p.tags.forEach(function (t) {
      const s = document.createElement('span');
      s.textContent = t;
      s.style.cssText = "font-family:'JetBrains Mono',monospace;font-size:12px;color:#c9d1da;border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:5px 12px";
      tags.appendChild(s);
    });
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    if (push) history.replaceState(null, '', '#project-' + p.n);
  }
  function closeProject() {
    if (dlg.open) { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); }
  }
  document.querySelectorAll('a.card[data-i]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); openProject(+a.getAttribute('data-i'), true); });
  });
  if (dlg) {
    $('pd-close').addEventListener('click', closeProject);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeProject(); });
    dlg.addEventListener('close', function () { if (/^#project-/.test(location.hash)) history.replaceState(null, '', '#work'); });
  }
  const m = /^#project-(\d+)$/.exec(location.hash);
  if (m) { const i = PROJECTS.findIndex(function (p) { return p.n === m[1]; }); if (i >= 0) openProject(i, false); }
})();
