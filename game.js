// Chakka Chalana — Realistic 3D Indian Village Tyre Runner (Three.js)
(function () {
  const THREE = window.THREE;
  const Models = window.VillageModels;

  const canvas = document.getElementById("game-canvas");

  // UI elements
  const hudEl = document.getElementById("hud");
  const touchControlsEl = document.getElementById("touch-controls");
  const introOverlay = document.getElementById("intro-overlay");
  const startOverlay = document.getElementById("start-overlay");
  const pauseOverlay = document.getElementById("pause-overlay");
  const gameoverOverlay = document.getElementById("gameover-overlay");
  const hintBanner = document.getElementById("hint-banner");

  const hudDistance = document.getElementById("hud-distance");
  const hudScore = document.getElementById("hud-score");
  const hudBest = document.getElementById("hud-best");
  const hudSpeed = document.getElementById("hud-speed");
  const balanceBar = document.getElementById("balance-bar");
  const comboBadge = document.getElementById("combo-badge");

  const gameoverTag = document.getElementById("gameover-tag");
  const gameoverTitle = document.getElementById("gameover-title");
  const gameoverReason = document.getElementById("gameover-reason");
  const resDistance = document.getElementById("res-distance");
  const resScore = document.getElementById("res-score");
  const resBest = document.getElementById("res-best");

  const btnIntroPlay = document.getElementById("btn-intro-play");
  const btnIntroControls = document.getElementById("btn-intro-controls");
  const btnStart = document.getElementById("btn-start");
  const btnRestart = document.getElementById("btn-restart");
  const btnBookWant = document.getElementById("btn-book-want");
  const btnBookLater = document.getElementById("btn-book-later");
  const choiceNote = document.getElementById("choice-note");
  const btnResume = document.getElementById("btn-resume");
  const btnRestartPause = document.getElementById("btn-restart-pause");
  const btnSound = document.getElementById("btn-sound");
  const btnPause = document.getElementById("btn-pause");
  const btnHit = document.getElementById("btn-hit");
  const btnFlick = document.getElementById("btn-flick");
  const btnLeft = document.getElementById("btn-left");
  const btnRight = document.getElementById("btn-right");

  const sound = new window.SoundEngine();
  let bestMeters = Number(localStorage.getItem("chakka_best_m") || 0);
  hudBest.textContent = `${bestMeters} m`;

  // ==================== THREE.JS SCENE & ATMOSPHERE ====================

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf0bd82);
  scene.fog = new THREE.FogExp2(0xefba7e, 0.0108);

  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 240);

  // Warm Golden-Hour Sky Dome
  function createSkyDome() {
    const c = document.createElement("canvas");
    c.width = 32;
    c.height = 256;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0.0, "#2672b5");
    g.addColorStop(0.32, "#6eb0da");
    g.addColorStop(0.55, "#f3c882");
    g.addColorStop(0.72, "#f2a25b");
    g.addColorStop(1.0, "#d4884c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 32, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.Mesh(
      new THREE.SphereGeometry(185, 24, 16),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })
    );
  }
  scene.add(createSkyDome());

  // Glowing Indian Sun Disc + Soft Halo
  const sunGroup = new THREE.Group();
  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(7.2, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xfff7d6, fog: false })
  );
  const sunHalo = new THREE.Mesh(
    new THREE.SphereGeometry(13.5, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffd27d, transparent: true, opacity: 0.24, fog: false })
  );
  sunGroup.add(sunDisc, sunHalo);
  sunGroup.position.set(18, 25, -135);
  scene.add(sunGroup);

  // Drifting Clouds & Flying Village Birds
  const clouds = [];
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xfff6e8, transparent: true, opacity: 0.68, fog: false });
  for (let i = 0; i < 10; i++) {
    const cg = new THREE.Group();
    const s1 = new THREE.Mesh(new THREE.SphereGeometry(2.8, 10, 8), cloudMat);
    const s2 = new THREE.Mesh(new THREE.SphereGeometry(2.1, 10, 8), cloudMat);
    s2.position.set(2.4, -0.4, 0);
    const s3 = new THREE.Mesh(new THREE.SphereGeometry(2.0, 10, 8), cloudMat);
    s3.position.set(-2.2, -0.5, 0.3);
    cg.add(s1, s2, s3);
    cg.scale.set(1.5, 0.6, 0.8);
    cg.position.set((Math.random() - 0.5) * 120, 21 + Math.random() * 14, -45 - Math.random() * 90);
    scene.add(cg);
    clouds.push(cg);
  }

  // Flock of small village birds gliding across the golden sky
  const birds = [];
  const birdMat = new THREE.MeshBasicMaterial({ color: 0x3b2a20, side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) {
    const bg = new THREE.Group();
    const wGeo = new THREE.PlaneGeometry(0.45, 0.16);
    const wL = new THREE.Mesh(wGeo, birdMat);
    wL.position.x = -0.22;
    const wR = new THREE.Mesh(wGeo, birdMat);
    wR.position.x = 0.22;
    bg.add(wL, wR);
    bg.position.set(-30 + i * 3.2, 13 + (i % 3) * 1.6, -45 - i * 4);
    bg.userData = { wL, wR, phase: i * 1.1 };
    scene.add(bg);
    birds.push(bg);
  }

  // Warm Golden-Hour Lighting + Crisp Real-Time Shadows
  const hemiLight = new THREE.HemisphereLight(0xffe9c2, 0x8a5830, 0.95);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xfff0cc, 1.55);
  dirLight.position.set(15, 24, 14);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 2048;
  dirLight.shadow.mapSize.height = 2048;
  dirLight.shadow.camera.near = 2;
  dirLight.shadow.camera.far = 80;
  dirLight.shadow.camera.left = -24;
  dirLight.shadow.camera.right = 24;
  dirLight.shadow.camera.top = 26;
  dirLight.shadow.camera.bottom = -18;
  dirLight.shadow.bias = -0.0004;
  scene.add(dirLight);

  // ==================== SMOOTH CURVED & UNDULATING 3D TERRAIN ====================

  const mats = Models.initMaterials();
  const LANE_X = [-2.25, 0, 2.25];
  const ROAD_WIDTH = 8.4;
  const FIELD_WIDTH = 104;
  const MESH_LEN = 132;
  const Z_SEGMENTS = 76; // High subdivision for silky-smooth hills & curves!

  function makeRibbonGeometry(width, zSegs, xSegs) {
    const geo = new THREE.PlaneGeometry(width, MESH_LEN, xSegs, zSegs);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, -52);
    return geo;
  }

  const roadGeo = makeRibbonGeometry(ROAD_WIDTH, Z_SEGMENTS, 6);
  const roadBaseX = new Float32Array(roadGeo.attributes.position.count);
  for (let i = 0; i < roadBaseX.length; i++) roadBaseX[i] = roadGeo.attributes.position.getX(i);
  const roadMesh = new THREE.Mesh(roadGeo, mats.road);
  roadMesh.receiveShadow = true;
  scene.add(roadMesh);

  const fieldGeo = makeRibbonGeometry(FIELD_WIDTH, Z_SEGMENTS, 8);
  const fieldBaseX = new Float32Array(fieldGeo.attributes.position.count);
  for (let i = 0; i < fieldBaseX.length; i++) fieldBaseX[i] = fieldGeo.attributes.position.getX(i);
  const fieldMesh = new THREE.Mesh(fieldGeo, mats.field);
  fieldMesh.receiveShadow = true;
  scene.add(fieldMesh);

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  // Smooth rolling village hills & dips (C1-continuous everywhere!)
  function getTerrainHeight(dist) {
    const ramp = smoothstep(4, 34, dist);
    const amp = Math.min(1.42, 0.85 + dist / 950);
    return (
      (Math.sin(dist * 0.055) * 1.12 +
        Math.sin(dist * 0.125 + 1.3) * 0.44 +
        Math.cos(dist * 0.24) * 0.14) *
      ramp *
      amp
    );
  }

  function getTerrainSlope(dist) {
    const d = 0.4;
    return (getTerrainHeight(dist + d) - getTerrainHeight(dist - d)) / (2 * d);
  }

  // Smooth sweeping Indian village S-curves
  function getRoadCurve(dist) {
    const ramp = smoothstep(6, 40, dist);
    return (Math.sin(dist * 0.019) * 6.8 + Math.sin(dist * 0.0085 + 1.2) * 4.6) * ramp;
  }

  function getRoadCurveSlope(dist) {
    const d = 0.5;
    return (getRoadCurve(dist + d) - getRoadCurve(dist - d)) / (2 * d);
  }

  // Curve offset in camera-local space so runner's tangent always points cleanly along -Z
  function getCurveOffsetAt(worldDist, refDist) {
    const dz = worldDist - refDist;
    const base = getRoadCurve(refDist);
    const baseSlope = getRoadCurveSlope(refDist);
    return getRoadCurve(worldDist) - base - baseSlope * dz;
  }

  // Relative yaw angle of the road at worldDist (so houses, fences, carts rotate naturally along curves!)
  function getCurveYawAt(worldDist, refDist) {
    const relSlope = getRoadCurveSlope(worldDist) - getRoadCurveSlope(refDist);
    return -Math.atan(relSlope);
  }

  function updateTerrainMeshes(refDist) {
    mats.road.map.offset.y = -(refDist * 0.11) % 1;
    mats.field.map.offset.y = -(refDist * 0.14) % 1;

    const rPos = roadGeo.attributes.position;
    for (let i = 0; i < rPos.count; i++) {
      const localZ = rPos.getZ(i);
      const worldDist = refDist - localZ;
      const y = getTerrainHeight(worldDist);
      const curveX = getCurveOffsetAt(worldDist, refDist);
      const yaw = getCurveYawAt(worldDist, refDist);
      // Keep road width perpendicular to the curve tangent
      const bx = roadBaseX[i];
      rPos.setX(i, bx * Math.cos(yaw) + curveX);
      rPos.setY(i, y);
    }
    rPos.needsUpdate = true;
    roadGeo.computeVertexNormals();

    const fPos = fieldGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      const localZ = fPos.getZ(i);
      const worldDist = refDist - localZ;
      const bx = fieldBaseX[i];
      const curveX = getCurveOffsetAt(worldDist, refDist);
      const rollHills = Math.min(3.5, Math.abs(bx) * 0.055) * (0.5 + 0.5 * Math.sin(worldDist * 0.04 + bx * 0.08));
      fPos.setX(i, bx + curveX);
      fPos.setY(i, getTerrainHeight(worldDist) - 0.12 + rollHills);
    }
    fPos.needsUpdate = true;
  }

  // ==================== CHARACTERS: PLAYER, MOM, AND RIVAL BOYS ====================

  const tyreMesh = Models.createTyreMesh();
  const childMesh = Models.createBoyMesh(mats.kurtaOrange, mats.shorts);
  const momMesh = Models.createMomMesh();
  momMesh.visible = false;
  scene.add(tyreMesh, childMesh, momMesh);

  // Upward strike flash arc right behind the slim tyre
  const hitArcMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.56, 18, 1, -0.5, 1.35),
    new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide, transparent: true, opacity: 0 })
  );
  hitArcMesh.rotation.y = Math.PI / 2;
  scene.add(hitArcMesh);

  // ==================== NATURAL LEGS + STICK THAT TOUCHES (NEVER PIERCES) THE TYRE RIM ====================

  // Knees only ever bend BACKWARD (negative X rotation), and only when that leg trails behind.
  function poseLegs(u, phase, amp) {
    const s = Math.sin(phase);
    const lHip = s * amp;
    const rHip = -s * amp;
    u.leftLeg.hipPivot.rotation.x = lHip;
    u.rightLeg.hipPivot.rotation.x = rHip;
    u.leftLeg.kneePivot.rotation.x = -(Math.max(0, -lHip) * 1.25 + 0.03);
    u.rightLeg.kneePivot.rotation.x = -(Math.max(0, -rHip) * 1.25 + 0.03);
  }

  function createWorldStick() {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.018, 1, 8), mats.bamboo);
    m.castShadow = true;
    scene.add(m);
    return m;
  }

  const TYRE_CENTER_Y = 0.528;
  const TYRE_OUTER_R = 0.528 + 0.036 + 0.02; // rubber + tread surface
  const _hand = new THREE.Vector3();
  const _tip = new THREE.Vector3();
  const _dir = new THREE.Vector3();
  const _yUp = new THREE.Vector3(0, 1, 0);

  // Stick held in an overhand grip angled ~45° diagonally forward toward the upper half of the tyre rim,
  // slightly above the hand plane so it matches the natural reference grip without piercing the tyre.
  function placeStick(stickMesh, boy, tyre, swing, power) {
    boy.updateMatrixWorld(true);
    tyre.updateMatrixWorld(true);
    boy.userData.stickPivot.getWorldPosition(_hand);

    const strike = swing > 0 ? Math.sin((1 - swing) * Math.PI) : 0;
    const gap = swing > 0.08 ? 0.0 : 0.015;
    _tip.set(-0.036 - gap, TYRE_CENTER_Y + 0.28, 0);
    tyre.localToWorld(_tip);
    // Keep contact on the upper half of the tyre with a subtle upward flick during a hit
    const minUpperY = tyre.position.y + TYRE_CENTER_Y + 0.14;
    const maxUpperY = tyre.position.y + TYRE_CENTER_Y + 0.44;
    _tip.y = Math.max(minUpperY, Math.min(maxUpperY, _hand.y + 0.02 + strike * 0.08 * power));

    _dir.subVectors(_tip, _hand);
    const dist = _dir.length();
    _dir.normalize();
    const butt = 0.04; // grip tail extending slightly behind the fist
    const maxLen = 0.22; // strictly less than half the original stick length
    const drawnLen = Math.min(maxLen, dist + butt);
    stickMesh.scale.set(1, drawnLen, 1);
    stickMesh.position.copy(_hand).addScaledVector(_dir, drawnLen * 0.5 - butt);
    stickMesh.quaternion.setFromUnitVectors(_yUp, _dir);
    return _tip;
  }

  const playerStick = createWorldStick();
  childMesh.userData.stick.visible = false;

  // ==================== MOM'S POP-UP SPEECH CAPTIONS ====================

  const momSpeech = document.getElementById("mom-speech");
  const momSpeechName = document.getElementById("mom-speech-name");
  const momSpeechText = document.getElementById("mom-speech-text");
  const MOM_LINES = [
    "Ruk ja nalayak! Abhi batati hoon!",
    "Kapde phir se gande kar diye?!",
    "Homework kiya? Bhaag kahan raha hai!",
    "Aaj tu ghar aa, phir dekhti hoon!",
    "Sharma ji ka beta dekh, kitna padhta hai!",
    "Khana thanda ho raha hai, ruk!",
    "Ye tyre kiska utha laya?!",
    "Dhoop mein ghoom raha hai, kaala ho jayega!",
    "Papa ko bataungi aaj!",
    "Ek chappal padegi na, sab bhool jayega!",
    "Doodh lene bheja tha, tyre chala raha hai?!",
    "Ruk! Mummy ki baat nahi sunega?!",
  ];
  let momLineTimer = 0;
  let momLineIdx = Math.floor(Math.random() * MOM_LINES.length);
  const _momHead = new THREE.Vector3();

  function updateMomSpeech(dt) {
    const show = (state === "playing" && mom.active && momMesh.visible) || state === "outro";
    if (!show) {
      momSpeech.classList.add("hidden");
      momLineTimer = 0;
      return;
    }
    momSpeech.classList.remove("hidden");

    momLineTimer -= dt;
    if (momLineTimer <= 0) {
      momLineIdx = (momLineIdx + 1 + Math.floor(Math.random() * (MOM_LINES.length - 1))) % MOM_LINES.length;
      momSpeechText.textContent = MOM_LINES[momLineIdx];
      momSpeech.classList.remove("pop");
      void momSpeech.offsetWidth; // restart pop animation
      momSpeech.classList.add("pop");
      momLineTimer = 1.7;
    }

    // Float the bubble above Mom's head; dock it at the bottom when she's behind the camera.
    _momHead.copy(momMesh.position);
    _momHead.y += 2.0;
    _momHead.project(camera);
    const onScreen = _momHead.z < 1 && Math.abs(_momHead.x) < 0.9 && _momHead.y < 0.85 && _momHead.y > -0.9;
    if (onScreen) {
      momSpeech.classList.remove("docked");
      momSpeech.style.left = `${(_momHead.x * 0.5 + 0.5) * window.innerWidth}px`;
      momSpeech.style.top = `${(-_momHead.y * 0.5 + 0.5) * window.innerHeight}px`;
      momSpeechName.textContent = "Mummy 🩴";
    } else {
      momSpeech.classList.add("docked");
      momSpeechName.textContent = "Mummy (right behind you!) 🩴";
    }
  }

  // Rival Village Boys rolling their own slim tyres alongside you!
  const rivals = [];
  function createRivalBoy(colorMat, shortsMat) {
    const boy = Models.createBoyMesh(colorMat, shortsMat);
    const tyre = Models.createTyreMesh();
    const stick = createWorldStick();
    boy.userData.stick.visible = false;
    boy.visible = false;
    tyre.visible = false;
    stick.visible = false;
    scene.add(boy, tyre);
    return {
      boy,
      tyre,
      stick,
      active: false,
      lane: 0,
      x: LANE_X[0],
      dist: 0,
      speed: 12.5,
      runPhase: Math.random() * 6,
      tyreAngle: 0,
      stickSwing: 0,
      hitCooldown: 0.4,
    };
  }
  rivals.push(createRivalBoy(mats.kurtaBlue, mats.shortsBrown));
  rivals.push(createRivalBoy(mats.kurtaGreen, mats.shorts));

  // ==================== VOLUMETRIC BILLOWING DUST SYSTEM ====================

  const dustPuffs = [];
  function spawnDustPuff(x, y, z, count = 2, scaleBase = 0.55, spread = 0.35, colorHex = 0xe8c088) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({
        map: mats.dustTex,
        color: colorHex,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(
        x + (Math.random() - 0.5) * spread,
        y + 0.14 + Math.random() * 0.16,
        z + (Math.random() - 0.5) * spread
      );
      const s = scaleBase * (0.7 + Math.random() * 0.65);
      sprite.scale.set(s, s, 1);
      scene.add(sprite);
      dustPuffs.push({
        sprite,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 0.65 + Math.random() * 0.95,
        vz: 1.8 + Math.random() * 2.4,
        grow: 1.4 + Math.random() * 1.1,
        life: 0.55 + Math.random() * 0.4,
        maxLife: 0.95,
      });
    }
  }

  function updateDustPuffs(dt) {
    for (let i = dustPuffs.length - 1; i >= 0; i--) {
      const p = dustPuffs[i];
      p.sprite.position.x += p.vx * dt;
      p.sprite.position.y += p.vy * dt;
      p.sprite.position.z += p.vz * dt;
      p.sprite.scale.x += p.grow * dt;
      p.sprite.scale.y += p.grow * dt;
      p.life -= dt;
      p.sprite.material.opacity = Math.max(0, (p.life / p.maxLife) * 0.62);
      if (p.life <= 0) {
        scene.remove(p.sprite);
        p.sprite.material.dispose();
        dustPuffs.splice(i, 1);
      }
    }
  }

  // ==================== GAME STATE ====================

  const GRAVITY = 28.5;
  // States: "menu" | "intro" | "playing" | "paused" | "outro" | "gameover"
  let state = "menu";
  let time = 0;
  let elapsedPlay = 0;
  let introTimer = 0;
  let outroTimer = 0;
  let outroReasonData = null;
  let menuDist = 0;
  let score = 0;
  let distanceMeters = 0;
  let lastHitTime = -10;
  let combo = 0;
  let comboTimer = 0;
  let hintTimer = 0;
  let shakeTime = 0;
  let shakeMag = 0;
  let nextObstacleDist = 30;
  let nextPropDist = -6;
  let nextBookDist = 10;
  let nextMilestoneM = 100;
  let gameoverChoiceMade = false;

  // Mom Chase & Outro Zig-Zag Escape state (she can NEVER catch him!)
  const mom = {
    active: false,
    distBehind: 5.5,
    x: -0.45,
    z: 2.5,
    timer: 0,
    runPhase: 0,
    nextTriggerDist: 65,
    outroKidX: 0,
    outroKidZ: -0.68,
    outroKidPhase: 0,
    outroMomX: 0,
    outroMomZ: 3.2,
    outroYawKid: 0,
    outroYawMom: 0,
  };

  let runner = null;
  let obstacles = [];
  let collectibles = [];
  let sideProps = [];

  function clearWorldEntities() {
    obstacles.forEach((o) => scene.remove(o.mesh));
    collectibles.forEach((c) => scene.remove(c.mesh));
    sideProps.forEach((p) => scene.remove(p.mesh));
    dustPuffs.forEach((p) => {
      scene.remove(p.sprite);
      p.sprite.material.dispose();
    });
    obstacles = [];
    collectibles = [];
    sideProps = [];
    dustPuffs.length = 0;
    rivals.forEach((r) => {
      r.active = false;
      r.boy.visible = false;
      r.tyre.visible = false;
      r.stick.visible = false;
    });
    mom.active = false;
    mom.nextTriggerDist = 55 + Math.random() * 30;
    momMesh.visible = false;
  }

  function resetGame() {
    clearWorldEntities();
    elapsedPlay = 0;
    introTimer = 0;
    outroTimer = 0;
    outroReasonData = null;
    score = 0;
    distanceMeters = 0;
    lastHitTime = -10;
    combo = 0;
    comboTimer = 0;
    shakeTime = 0;
    nextObstacleDist = 32;
    nextPropDist = -8;
    nextBookDist = 10;
    nextMilestoneM = 100;

    runner = {
      lane: 1,
      x: 0,
      dist: 0,
      y: 0,
      vy: 0,
      speed: 0,
      grounded: true,
      coyote: 0.12,
      runPhase: 0,
      stickSwing: 0,
      stickPower: 1,
      tyreY: 0,
      tyreVy: 0,
      tyreAngle: 0,
      balance: 100,
      wobblePhase: 0,
      laneLean: 0,
      toppled: false,
      toppleProgress: 0,
      introPushed: false,
    };

    tyreMesh.visible = true;
    childMesh.visible = true;

    populateProps(122);
    spawnObstacles(122);
    updateHUD();
  }

  function showHint(text, duration = 2.8) {
    hintBanner.textContent = text;
    hintBanner.classList.remove("hidden");
    hintTimer = duration;
  }

  // ==================== SPAWNING PROPS, VILLAGERS & OBSTACLES ====================

  function populateProps(untilDist) {
    while (nextPropDist < untilDist) {
      for (const side of [-1, 1]) {
        const r = Math.random();
        let mesh;
        let lateral;
        if (r < 0.34) {
          mesh = Models.createVillageHouseMesh(side);
          lateral = side * (ROAD_WIDTH * 0.5 + 4.3 + Math.random() * 1.4);
        } else if (r < 0.58) {
          mesh = Models.createBanyanTreeMesh(side);
          lateral = side * (ROAD_WIDTH * 0.5 + 3.0 + Math.random() * 1.8);
        } else if (r < 0.80) {
          mesh = Models.createPalmTreeMesh(side);
          lateral = side * (ROAD_WIDTH * 0.5 + 2.7 + Math.random() * 2.2);
        } else if (r < 0.92) {
          mesh = Models.createFenceAndPoleMesh(side);
          lateral = side * (ROAD_WIDTH * 0.5 + 1.15);
        } else {
          mesh = Models.createHaystackMesh();
          lateral = side * (ROAD_WIDTH * 0.5 + 3.1 + Math.random() * 1.4);
        }

        const scale = 0.9 + Math.random() * 0.22;
        mesh.scale.setScalar(scale);
        scene.add(mesh);
        sideProps.push({
          mesh,
          dist: nextPropDist + (Math.random() - 0.5) * 1.8,
          lateral,
        });
      }

      // Festive Marigold Toran Arch every ~42m
      if (nextPropDist > 20 && Math.floor(nextPropDist / 42) !== Math.floor((nextPropDist - 7.8) / 42)) {
        const arch = Models.createMarigoldArchMesh(ROAD_WIDTH * 0.5);
        scene.add(arch);
        sideProps.push({ mesh: arch, dist: nextPropDist, lateral: 0, baseYaw: 0 });
      }

      // Roadside 3D Book Promotion Hoarding ("CLICK, DONE") right on the road shoulder!
      if (nextPropDist >= nextBookDist) {
        const side = Math.floor(nextBookDist / 28) % 2 === 0 ? 1 : -1;
        const board = Models.createBookBillboardMesh(side);
        scene.add(board);
        sideProps.push({
          mesh: board,
          dist: nextBookDist,
          lateral: side * (ROAD_WIDTH * 0.5 + 1.25),
          baseYaw: -side * 0.36,
        });
        nextBookDist += 28;
      }

      nextPropDist += 7.8;
    }

    const refDist = state === "menu" ? menuDist : runner ? runner.dist : 0;
    for (let i = sideProps.length - 1; i >= 0; i--) {
      if (sideProps[i].dist < refDist - 14) {
        scene.remove(sideProps[i].mesh);
        sideProps.splice(i, 1);
      }
    }
  }

  function spawnObstacles(untilDist) {
    while (nextObstacleDist < untilDist) {
      const laneOrder = [0, 1, 2].sort(() => Math.random() - 0.5);
      const count = nextObstacleDist > 52 && Math.random() < 0.45 ? 2 : 1;

      for (let i = 0; i < count; i++) {
        const lane = laneOrder[i];
        const r = Math.random();
        let type;
        if (nextObstacleDist < 42) {
          type = r < 0.35 ? "puddle" : r < 0.65 ? "dog" : r < 0.85 ? "villager" : "stones";
        } else {
          if (r < 0.22) type = "cow";
          else if (r < 0.42) type = "villager";
          else if (r < 0.60) type = "dog";
          else if (r < 0.74) type = "puddle";
          else if (r < 0.85) type = "stones";
          else if (r < 0.94) type = "cart";
          else type = "chicken";
        }

        let mesh;
        let hitHeight = 0.85;
        let hitHalfW = 0.82;
        let walkSpeed = 0;

        if (type === "cow") {
          mesh = Models.createCowMesh();
          hitHeight = 1.35;
          hitHalfW = 0.85;
          walkSpeed = Math.random() < 0.55 ? -1.4 : 1.1; // Strolling along the village lane
        } else if (type === "villager") {
          const isWoman = Math.random() < 0.5;
          mesh = Models.createVillagerMesh(isWoman);
          hitHeight = 1.68;
          hitHalfW = 0.68;
          walkSpeed = Math.random() < 0.5 ? 2.1 : -2.2; // Actively walking along the village lane!
          if (walkSpeed > 0) mesh.rotation.y = Math.PI; // Walking away
        } else if (type === "cart") {
          mesh = Models.createCartMesh();
          hitHeight = 1.65;
          hitHalfW = 0.92;
          walkSpeed = Math.random() < 0.6 ? -2.8 : 2.4; // Moving ox-pulled baggi with human driver!
        } else if (type === "dog") {
          const sleeping = Math.random() < 0.35;
          mesh = Models.createDogMesh(sleeping);
          hitHeight = 0.68;
          hitHalfW = 0.68;
          walkSpeed = sleeping ? 0 : (Math.random() < 0.6 ? -3.0 : 2.2); // Awake dogs trot down the lane!
        } else if (type === "puddle") {
          mesh = Models.createPuddleMesh();
          hitHeight = 0.22;
          hitHalfW = 0.92;
        } else if (type === "stones") {
          mesh = Models.createStonesMesh();
          hitHeight = 0.58;
          hitHalfW = 0.72;
        } else {
          mesh = Models.createChickenMesh();
          hitHeight = 0.5;
          hitHalfW = 0.45;
        }

        scene.add(mesh);
        obstacles.push({
          type,
          lane,
          x: LANE_X[lane],
          dist: nextObstacleDist + i * 1.4,
          hitHeight,
          hitHalfW,
          walkSpeed,
          mesh,
          passed: false,
          triggered: false,
          scared: false,
          vx: 0,
          jumpY: 0,
          jumpVy: 0,
          animPhase: Math.random() * Math.PI * 2,
        });

        if ((type === "dog" || type === "puddle" || type === "stones") && Math.random() < 0.55) {
          const m = Models.createMangoMesh();
          scene.add(m);
          collectibles.push({
            x: LANE_X[lane],
            dist: nextObstacleDist + i * 1.4,
            yOffset: 1.72,
            mesh: m,
            collected: false,
            bobPhase: Math.random() * Math.PI * 2,
          });
        }
      }

      // Row of golden mangoes in the clear lane
      const clearLane = laneOrder[2];
      if (Math.random() < 0.65) {
        for (let k = 0; k < 3; k++) {
          const m = Models.createMangoMesh();
          scene.add(m);
          collectibles.push({
            x: LANE_X[clearLane],
            dist: nextObstacleDist - 2.4 + k * 2.4,
            yOffset: 0.72,
            mesh: m,
            collected: false,
            bobPhase: k * 0.7,
          });
        }
      }

      const spacing = Math.max(14, 22.5 - nextObstacleDist * 0.014);
      nextObstacleDist += spacing + Math.random() * 7.5;
    }

    const refDist = runner ? runner.dist : 0;
    for (let i = obstacles.length - 1; i >= 0; i--) {
      if (obstacles[i].dist < refDist - 10) {
        scene.remove(obstacles[i].mesh);
        obstacles.splice(i, 1);
      }
    }
    for (let i = collectibles.length - 1; i >= 0; i--) {
      if (collectibles[i].collected || collectibles[i].dist < refDist - 6) {
        scene.remove(collectibles[i].mesh);
        collectibles.splice(i, 1);
      }
    }
  }

  // ==================== RIVAL VILLAGE BOYS & MOM CHASE ====================

  function updateRivals(dt) {
    for (let idx = 0; idx < rivals.length; idx++) {
      const rv = rivals[idx];
      if (!rv.active) {
        // Spawn rival boy alongside the player periodically!
        if (elapsedPlay > 3.0 + idx * 6 && Math.random() < dt * 0.25) {
          const otherLanes = [0, 1, 2].filter((l) => l !== runner.lane);
          rv.lane = otherLanes[Math.floor(Math.random() * otherLanes.length)];
          rv.x = LANE_X[rv.lane];
          rv.dist = runner.dist - 5.5 + idx * 2.5;
          rv.speed = runner.speed + 2.8;
          rv.active = true;
          rv.boy.visible = true;
          rv.tyre.visible = true;
          if (idx === 0 && hintTimer <= 0) {
            showHint("Village friends are racing their tyres alongside you!", 2.2);
          }
        }
        continue;
      }

      // Rival boy dodges obstacles ahead of them
      for (const obs of obstacles) {
        if (obs.lane === rv.lane && obs.dist > rv.dist && obs.dist < rv.dist + 10) {
          const safe = [0, 1, 2].filter((l) => l !== rv.lane && l !== runner.lane);
          if (safe.length) rv.lane = safe[0];
        }
      }

      const tx = LANE_X[rv.lane];
      rv.x += (tx - rv.x) * Math.min(1, dt * 8);
      // Dynamic pacing so they stay excitingly near the player for a while
      const desiredSpd = runner.speed + Math.sin(time * 0.8 + idx * 2.1) * 2.4;
      rv.speed += (desiredSpd - rv.speed) * dt * 1.4;
      rv.dist += rv.speed * dt;
      rv.runPhase += dt * Math.max(4, rv.speed * 0.9);
      rv.tyreAngle += (rv.speed / 0.5) * dt;

      rv.hitCooldown -= dt;
      if (rv.hitCooldown <= 0) {
        rv.stickSwing = 1.0;
        rv.hitCooldown = 0.55 + Math.random() * 0.45;
      }
      rv.stickSwing = Math.max(0, rv.stickSwing - dt * 5.2);

      // Position rival boy slightly left of his tyre so BOTH stick & tyre are on his RIGHT side!
      const dzTyre = rv.dist + 1.1 - runner.dist;
      const dzBoy = rv.dist + 0.35 - runner.dist;
      const curveT = getCurveOffsetAt(rv.dist + 1.1, runner.dist);
      const curveB = getCurveOffsetAt(rv.dist + 0.35, runner.dist);
      const yaw = getCurveYawAt(rv.dist + 0.7, runner.dist);

      rv.tyre.position.set(rv.x + curveT, getTerrainHeight(rv.dist + 1.1), -dzTyre);
      rv.tyre.rotation.y = yaw;
      rv.tyre.userData.spinGroup.rotation.x = -rv.tyreAngle;

      const bob = Math.abs(Math.cos(rv.runPhase)) * 0.06;
      rv.boy.position.set(rv.x - 0.44 + curveB, getTerrainHeight(rv.dist + 0.80) + bob, -dzTyre + 0.33);
      rv.boy.rotation.y = yaw - 0.04;

      const u = rv.boy.userData;
      const st = Math.sin(rv.runPhase);
      poseLegs(u, rv.runPhase, 0.6);
      u.leftArm.rotation.x = -st * 0.5;
      const whip = rv.stickSwing > 0 ? Math.sin((1 - rv.stickSwing) * Math.PI) : 0;
      u.torsoPivot.rotation.x = -0.06;
      u.headPivot.rotation.x = 0.04;
      u.rightArm.rotation.x = 0.12 + whip * 0.45;
      rv.stick.visible = true;
      placeStick(rv.stick, rv.boy, rv.tyre, rv.stickSwing, 1);

      // Kick up dust behind rival's tyre!
      if (Math.abs(dzTyre) < 20 && Math.random() < dt * 7) {
        spawnDustPuff(rv.x + curveT, getTerrainHeight(rv.dist + 1.1), -dzTyre + 0.3, 1, 0.45, 0.25);
      }

      // Despawn when far ahead or behind
      if (rv.dist > runner.dist + 38 || rv.dist < runner.dist - 14) {
        rv.active = false;
        rv.boy.visible = false;
        rv.tyre.visible = false;
        rv.stick.visible = false;
      }
    }
  }

  function triggerMomChase() {
    if (mom.active) return;
    mom.active = true;
    mom.caught = false;
    mom.distBehind = 4.2;
    mom.x = runner.x - 0.50;
    mom.timer = 8.5;
    momMesh.visible = true;
    sound.playMomAlarm();
    sound.setMusicMode("chase");
    showHint("MOM IS CHASING YOU WITH A CHAPPAL! 🩴 Tap SPACE faster to escape!", 3.2);
  }

  function updateMom(dt) {
    if (!mom.active) {
      if (runner.dist > mom.nextTriggerDist && state === "playing") {
        triggerMomChase();
        mom.nextTriggerDist = runner.dist + 85 + Math.random() * 55;
      }
      return;
    }

    mom.timer -= dt;
    mom.runPhase += dt * 13;
    mom.x += (runner.x - 0.50 - mom.x) * Math.min(1, dt * 6);

    // Mom closes in to tease/pressure him, but NEVER catches him during gameplay!
    const speedDelta = (runner.speed - 12.2) * 0.30;
    mom.distBehind += speedDelta * dt;
    mom.distBehind = Math.max(1.35, Math.min(6.2, mom.distBehind));

    const momWorldDist = runner.dist - mom.distBehind;
    const curveM = getCurveOffsetAt(momWorldDist, runner.dist);
    const groundY = getTerrainHeight(momWorldDist);
    const bob = Math.abs(Math.cos(mom.runPhase)) * 0.1;

    momMesh.position.set(mom.x + curveM, groundY + bob, mom.distBehind);
    momMesh.rotation.y = getCurveYawAt(momWorldDist, runner.dist);

    // Animate Mom running & furiously waving her chappal!
    const u = momMesh.userData;
    const st = Math.sin(mom.runPhase);
    u.footL.position.z = st * 0.18;
    u.footR.position.z = -st * 0.18;
    u.leftArm.rotation.x = -st * 0.7;
    u.rightArm.rotation.x = -0.2 + Math.sin(mom.runPhase * 1.4) * 0.55;
    u.chappalGroup.rotation.x = 0.5 + Math.sin(mom.runPhase * 1.4) * 0.5;

    if (Math.random() < dt * 9) {
      spawnDustPuff(mom.x + curveM, groundY, mom.distBehind + 0.25, 1, 0.55, 0.3);
    }

    // Escaped Mom!
    if (mom.timer <= 0 || mom.distBehind >= 5.9) {
      mom.active = false;
      momMesh.visible = false;
      score += 100;
      sound.playEscape();
      sound.setMusicMode("play");
      showHint("MOM COULDN'T CATCH YOU! +100", 2.2);
    }
  }

  // ==================== PLAYER ACTIONS ====================

  function switchLane(dir) {
    if (state !== "playing" || runner.toppled) return;
    const next = Math.max(0, Math.min(2, runner.lane + dir));
    if (next !== runner.lane) {
      runner.lane = next;
      runner.laneLean = dir;
      sound.playWhoosh(0.65);
      spawnDustPuff(runner.x, getTerrainHeight(runner.dist), -1.1, 4, 0.55, 0.4);
    }
  }

  function performStickHit(isHighFlick) {
    if (state !== "playing" || runner.toppled) return;

    runner.stickSwing = 1.0;
    runner.stickPower = isHighFlick ? 1.35 : 1.0;
    const gy = getTerrainHeight(runner.dist + 1.15);

    if (isHighFlick) {
      if (runner.grounded || runner.coyote > 0 || runner.y < 0.35) {
        runner.vy = 11.4;
        runner.tyreVy = 12.2;
        runner.grounded = false;
        runner.coyote = 0;
        runner.speed = Math.min(25, Math.max(runner.speed + 2.8, 14.5));
        runner.balance = Math.min(100, runner.balance + 24);
        sound.playHighFlick();
        spawnDustPuff(runner.x, gy, -1.15, 7, 0.72, 0.55);
        lastHitTime = elapsedPlay;
      } else {
        sound.playTyreHit(0.65, false);
      }
      return;
    }

    const dtSinceHit = elapsedPlay - lastHitTime;
    const sweetSpot = dtSinceHit >= 0.24 && dtSinceHit <= 0.95;
    lastHitTime = elapsedPlay;

    if (sweetSpot) {
      combo = Math.min(10, combo + 1);
      comboTimer = 1.65;
      score += 10 * combo;
    } else if (dtSinceHit > 1.25) {
      combo = 1;
      comboTimer = 1.25;
      score += 5;
    }

    runner.speed = Math.min(26, runner.speed + (sweetSpot ? 4.8 : 3.7));
    runner.balance = Math.min(100, runner.balance + (sweetSpot ? 28 : 20));
    if (runner.tyreY < 0.28) {
      runner.tyreVy = Math.max(runner.tyreVy, 3.5);
    }

    sound.playTyreHit(sweetSpot ? 1.15 : 0.95, sweetSpot);
    spawnDustPuff(runner.x, gy, -1.15, sweetSpot ? 5 : 3, 0.62, 0.42);
  }

  // Start Game-Over Outro Animation: Mom sprints toward him with chappal, he runs away zig-zagging — she can NEVER catch him!
  function startOutro(tag, title, reason) {
    if (state === "outro" || state === "gameover") return;
    state = "outro";
    outroTimer = 0;
    runner.toppled = true;
    outroReasonData = { tag, title, reason };
    sound.playTopple();
    shakeTime = 0.32;
    shakeMag = 0.24;
    spawnDustPuff(runner.x, getTerrainHeight(runner.dist + 1.15), -1.15, 12, 0.85, 0.75);

    // Initialize the hilarious zig-zag chase!
    mom.active = true;
    momMesh.visible = true;
    mom.outroKidX = runner.x - 0.44;
    mom.outroKidZ = -0.68;
    mom.outroKidPhase = 0;
    mom.outroMomX = runner.x - 0.44;
    mom.outroMomZ = 3.6; // Mom charges in from behind!
    mom.outroYawKid = 0;
    mom.outroYawMom = 0;

    touchControlsEl.classList.add("hidden");
    momLineTimer = 0;
    sound.setMusicMode("outro");
    showHint("RUN! MOM IS CHASING WITH HER CHAPPAL — SHE CAN'T CATCH YOU! 🩴🏃", 3.2);
  }

  function finishGameOver() {
    state = "gameover";
    gameoverChoiceMade = false;
    choiceNote.classList.remove("hidden");
    btnRestart.classList.add("hidden");
    sound.playGameOverCard();
    sound.setMusicMode("gameover");
    if (distanceMeters > bestMeters) {
      bestMeters = distanceMeters;
      localStorage.setItem("chakka_best_m", String(bestMeters));
      hudBest.textContent = `${bestMeters} m`;
    }

    gameoverTag.textContent = outroReasonData.tag;
    gameoverTitle.textContent = outroReasonData.title;
    gameoverReason.textContent = outroReasonData.reason;
    resDistance.textContent = `${distanceMeters} m`;
    resScore.textContent = String(Math.floor(score));
    resBest.textContent = `${bestMeters} m`;
    gameoverOverlay.classList.remove("hidden");
  }

  // ==================== SYNC & ANIMATION ====================

  function syncWorldPositions(refDist) {
    for (const p of sideProps) {
      const dz = p.dist - refDist;
      const curveX = getCurveOffsetAt(p.dist, refDist);
      const yaw = getCurveYawAt(p.dist, refDist);
      p.mesh.position.set(p.lateral * Math.cos(yaw) + curveX, getTerrainHeight(p.dist) - 0.05, -dz);
      p.mesh.rotation.y = yaw + (p.baseYaw || 0);
      if (p.mesh.userData.swayGroup) {
        p.mesh.userData.swayGroup.rotation.z = Math.sin(time * 1.8 + p.dist) * 0.04;
      }
      if (p.mesh.userData.bystander) {
        const b = p.mesh.userData.bystander;
        const bu = b.userData;
        const phase = time * 4.2 + p.dist;
        // Friendly porch movement: gentle pacing + bob + waving arm!
        b.position.z = 0.8 + Math.sin(time * 1.4 + p.dist) * 0.35;
        b.position.y = 0.28 + Math.abs(Math.cos(phase)) * 0.03;
        if (bu.armL) {
          bu.armL.rotation.z = -2.35 + Math.sin(time * 6.5 + p.dist) * 0.32;
        }
        if (bu.skirt) {
          bu.skirt.rotation.z = Math.sin(phase) * 0.05;
        } else if (bu.legL) {
          const st = Math.sin(phase) * 0.22;
          bu.legL.rotation.x = st;
          bu.legR.rotation.x = -st;
        }
      }
    }

    for (const o of obstacles) {
      const dz = o.dist - refDist;
      const curveX = getCurveOffsetAt(o.dist, refDist);
      const yaw = getCurveYawAt(o.dist, refDist);
      o.mesh.position.set(o.x * Math.cos(yaw) + curveX, getTerrainHeight(o.dist) + o.jumpY, -dz);
      const u = o.mesh.userData;
      if (o.type === "cart") {
        // Baggi pulled by ox: face direction of travel, spin wheels, walk ox legs, bob driver!
        o.mesh.rotation.y = yaw + (o.walkSpeed > 0 ? Math.PI : 0);
        if (u.wheels) {
          const wheelRot = o.animPhase * 0.72;
          u.wheels.forEach((wg) => { wg.rotation.x = wheelRot; });
        }
        if (u.oxLegs) {
          const g = Math.sin(o.animPhase * 1.3) * 0.42;
          u.oxLegs[0].rotation.x = g;
          u.oxLegs[1].rotation.x = -g;
          u.oxLegs[2].rotation.x = -g;
          u.oxLegs[3].rotation.x = g;
        }
        if (u.driver) {
          u.driver.position.y = 1.0 + Math.abs(Math.sin(o.animPhase * 1.3)) * 0.04;
        }
      } else if (o.type === "cow") {
        o.mesh.rotation.y = yaw + (o.walkSpeed > 0 ? Math.PI : 0);
        if (u.legs) {
          const g = Math.sin(o.animPhase * 1.2) * 0.34;
          u.legs[0].rotation.x = g;
          u.legs[1].rotation.x = -g;
          u.legs[2].rotation.x = -g;
          u.legs[3].rotation.x = g;
        }
      } else if (o.type === "dog") {
        if (!u.sleeping) {
          o.mesh.rotation.y = yaw + (o.walkSpeed > 0 ? Math.PI : 0);
          if (u.legs) {
            const g = Math.sin(o.animPhase * 2.4) * 0.52;
            u.legs[0].rotation.x = g;
            u.legs[1].rotation.x = -g;
            u.legs[2].rotation.x = -g;
            u.legs[3].rotation.x = g;
          }
        } else {
          o.mesh.rotation.y = yaw;
        }
      } else if (o.type === "villager") {
        o.mesh.rotation.y = yaw + (o.walkSpeed > 0 ? Math.PI : 0);
        const w = Math.sin(o.animPhase * 1.6);
        const bob = Math.abs(Math.cos(o.animPhase * 1.6)) * 0.06;
        o.mesh.position.y += bob;
        if (u.isWoman) {
          if (u.skirt) u.skirt.rotation.z = w * 0.08;
          if (u.armL) u.armL.rotation.x = -w * 0.45;
        } else {
          if (u.legL) {
            u.legL.rotation.x = w * 0.48;
            u.legR.rotation.x = -w * 0.48;
          }
          if (u.armL) u.armL.rotation.x = -w * 0.42;
          if (u.armR) u.armR.rotation.x = w * 0.32;
        }
      }
      if (u.tail) {
        u.tail.rotation.z = Math.sin(o.animPhase * 2) * 0.35;
      }
    }

    for (const c of collectibles) {
      if (c.collected) continue;
      const dz = c.dist - refDist;
      const curveX = getCurveOffsetAt(c.dist, refDist);
      c.mesh.position.set(c.x + curveX, getTerrainHeight(c.dist) + c.yOffset + Math.sin(c.bobPhase) * 0.14, -dz);
      c.mesh.rotation.y += 0.045;
    }
  }

  function updateCharacterModels(dt) {
    const tyreDist = runner.dist + 1.15;
    const childDist = runner.dist + 0.45;
    const tyreGroundY = getTerrainHeight(tyreDist);
    const childGroundY = getTerrainHeight(childDist);

    // 1. SLIM TYRE POSITION, SPIN & CONTACT RECOIL WHEN STRUCK BY SHORT STICK
    tyreMesh.position.set(runner.x, tyreGroundY + runner.tyreY, -1.15);
    tyreMesh.userData.spinGroup.rotation.x = -runner.tyreAngle;

    // Subtle elastic rubber recoil when the short stick taps the tyre upward!
    const contactPulse = runner.stickSwing > 0.35 ? Math.sin(((runner.stickSwing - 0.35) / 0.65) * Math.PI) : 0;
    tyreMesh.scale.set(1 - contactPulse * 0.06, 1 + contactPulse * 0.08, 1 - contactPulse * 0.04);

    let tilt = -runner.laneLean * 0.24;
    if (runner.toppled) {
      tilt = runner.toppleProgress * 1.5;
      tyreMesh.position.y = tyreGroundY + (1 - runner.toppleProgress) * 0.08;
    } else if (runner.balance < 55) {
      const wobAmt = ((55 - runner.balance) / 55) * 0.42;
      tilt += Math.sin(runner.wobblePhase) * wobAmt;
    }
    tyreMesh.rotation.z = tilt;

    // 2. CHILD RIGHT ALONGSIDE BACK-LEFT OF TYRE SO SHORT STICK TIP TOUCHES THE TYRE RIM!
    const u = childMesh.userData;

    if (state === "outro" || state === "gameover") {
      // Handled live by the zig-zag Mom-chase outro animation! Kid keeps the stick in hand.
      hitArcMesh.material.opacity = 0;
      playerStick.visible = false;
      u.stick.visible = true;
      return;
    }

    const isMoving = runner.speed > 0.6;
    const bob = runner.grounded && isMoving ? Math.abs(Math.cos(runner.runPhase)) * 0.06 : 0;
    // Kid runs upright just behind-left of the tyre center so his overhand stick angles ~45° onto the upper half
    childMesh.position.set(runner.x - 0.44, getTerrainHeight(runner.dist + 0.80) + runner.y + bob, -0.82);
    childMesh.rotation.z = -runner.laneLean * 0.12;
    childMesh.rotation.y = -0.04;

    const strideOpp = Math.sin(runner.runPhase + Math.PI);
    if (runner.grounded && isMoving) {
      poseLegs(u, runner.runPhase, 0.6);
    } else if (!runner.grounded) {
      // Mid-air tuck: one knee forward, other trailing — both bending the correct way
      poseLegs(u, Math.PI * 0.5, 0.45);
    } else {
      poseLegs(u, 0, 0);
    }
    u.leftArm.rotation.x = isMoving ? strideOpp * 0.5 : 0;

    // Upright body; only the stick arm moves. Quick wind-back, then brisk upward flick along the rim.
    const swingProgress = 1 - runner.stickSwing;
    const upWhip = runner.stickSwing > 0 ? Math.sin(swingProgress * Math.PI) * runner.stickPower : 0;
    const preDip = runner.stickSwing > 0.8 ? -0.12 : 0;

    u.torsoPivot.rotation.x = -0.06;
    u.headPivot.rotation.x = 0.04;
    u.rightArm.rotation.x = 0.12 + preDip + upWhip * 0.45;
    u.stick.visible = false;
    playerStick.visible = true;
    const tip = placeStick(playerStick, childMesh, tyreMesh, runner.stickSwing, runner.stickPower);

    // Contact flash exactly where the stick tip meets the rim
    if (runner.stickSwing > 0.18) {
      hitArcMesh.position.copy(tip);
      hitArcMesh.material.color.setHex(runner.stickPower > 1.1 ? 0x34d399 : 0xfde047);
      hitArcMesh.material.opacity = runner.stickSwing * 0.82;
    } else {
      hitArcMesh.material.opacity = 0;
    }
  }

  function update(dt) {
    time += dt;

    // Ambient sky life: drifting clouds & gliding village birds
    for (const cg of clouds) {
      cg.position.x += dt * 0.35;
      if (cg.position.x > 65) cg.position.x = -65;
    }
    for (const bg of birds) {
      bg.position.x += dt * 2.2;
      if (bg.position.x > 45) bg.position.x = -45;
      const flap = Math.sin(time * 7 + bg.userData.phase) * 0.55;
      bg.userData.wL.rotation.z = flap;
      bg.userData.wR.rotation.z = -flap;
    }

    if (state === "menu") {
      menuDist += 9.5 * dt;
      tyreMesh.visible = false;
      childMesh.visible = false;
      playerStick.visible = false;
      momMesh.visible = false;
      hitArcMesh.material.opacity = 0;
      populateProps(menuDist + 122);
      updateTerrainMeshes(menuDist);
      syncWorldPositions(menuDist);
      const gy = getTerrainHeight(menuDist);
      camera.position.set(Math.sin(time * 0.45) * 1.2, gy + 3.4, 4.6);
      camera.lookAt(getCurveOffsetAt(menuDist + 18, menuDist) * 0.4, gy + 1.3, -18);
      return;
    }

    if (state === "paused") return;

    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
    if (hintTimer > 0) {
      hintTimer -= dt;
      if (hintTimer <= 0) hintBanner.classList.add("hidden");
    }

    updateDustPuffs(dt);

    // ==================== INTRO CUTSCENE ANIMATION ====================
    if (state === "intro") {
      introTimer += dt;
      const t = Math.min(1, introTimer / 1.75);
      const ease = t * t * (3 - 2 * t);

      // At t = 0.45s, the kid gives his first big upward stick hit to launch the tyre!
      if (introTimer >= 0.55 && !runner.introPushed) {
        runner.introPushed = true;
        runner.stickSwing = 1.0;
        runner.speed = 13.5;
        sound.playTyreHit(1.15, true);
        spawnDustPuff(runner.x, getTerrainHeight(runner.dist + 1.15), -1.15, 10, 0.72, 0.55);
      }

      if (runner.introPushed) {
        runner.dist += runner.speed * dt;
        runner.tyreAngle += (runner.speed / 0.5) * dt;
        runner.runPhase += dt * runner.speed * 0.92;
        runner.stickSwing = Math.max(0, runner.stickSwing - dt * 4.5);
        if (Math.random() < dt * 12) {
          spawnDustPuff(runner.x, getTerrainHeight(runner.dist + 1.15), -1.15, 1, 0.48, 0.3);
        }
      }

      updateTerrainMeshes(runner.dist);
      syncWorldPositions(runner.dist);
      updateCharacterModels(dt);

      // Sweep camera smoothly from front-right 3/4 view around to behind-the-runner chase view!
      const gy = getTerrainHeight(runner.dist);
      const angle = (1 - ease) * 2.15; // Sweeps from side-front to directly behind (0)
      const radius = 3.2 + ease * 1.4;
      camera.position.set(
        Math.sin(angle) * radius + 0.22,
        gy + 1.65 + ease * 1.3,
        Math.cos(angle) * radius
      );
      camera.lookAt(0.18, gy + 0.95, -1.1 - ease * 13);

      if (introTimer >= 1.75) {
        state = "playing";
        sound.setMusicMode("play");
        hudEl.classList.remove("hidden");
        touchControlsEl.classList.remove("hidden");
        showHint("SPACE / Click: Hit tyre UPWARD  •  ← →: Switch lanes  •  ↑ / W: Flick Jump!", 4.0);
      }
      return;
    }

    // ==================== GAME OVER OUTRO: MOM CHASES WITH CHAPPAL, KID ZIG-ZAGS AWAY & SHE CAN NEVER CATCH HIM! ====================
    if (state === "outro" || state === "gameover") {
      outroTimer += dt;
      runner.toppleProgress = Math.min(1, runner.toppleProgress + dt * 2.8);
      runner.speed *= Math.pow(0.05, dt);
      runner.dist += runner.speed * dt;
      updateTerrainMeshes(runner.dist);
      syncWorldPositions(runner.dist);
      updateCharacterModels(dt);

      const gy = getTerrainHeight(runner.dist);

      // Kid runs away zig-zagging here and there across the village lane in a lively figure-8!
      mom.outroKidPhase += dt;
      const t = mom.outroKidPhase;
      const targetKidX = runner.x + Math.sin(t * 2.4) * 2.45;
      const targetKidZ = -1.9 + Math.sin(t * 4.8) * 1.15 - Math.min(2.2, t * 0.45);
      const kdx = targetKidX - mom.outroKidX;
      const kdz = targetKidZ - mom.outroKidZ;
      mom.outroKidX += kdx * Math.min(1, dt * 4.2);
      mom.outroKidZ += kdz * Math.min(1, dt * 4.2);
      if (Math.hypot(kdx, kdz) > 0.02) {
        mom.outroYawKid = Math.atan2(-kdx, -kdz);
      }

      const kidRun = t * 18;
      const kidBob = Math.abs(Math.cos(kidRun)) * 0.10;
      const kidWorldDist = runner.dist - mom.outroKidZ;
      childMesh.position.set(mom.outroKidX, getTerrainHeight(kidWorldDist) + kidBob, mom.outroKidZ);
      childMesh.rotation.y = mom.outroYawKid;
      childMesh.rotation.z = 0;

      // Kid sprinting frantically with arms pumping!
      const ku = childMesh.userData;
      const ks = Math.sin(kidRun);
      poseLegs(ku, kidRun, 0.78);
      ku.torsoPivot.rotation.x = -0.10;
      ku.headPivot.rotation.x = 0.06;
      ku.leftArm.rotation.x = -ks * 0.95;
      ku.rightArm.rotation.x = ks * 0.95;
      ku.stickPivot.rotation.x = 0.25;

      // Mom charges frantically after him waving her chappal, ALWAYS staying ~1.4m behind so she can NEVER catch him!
      const mdx = mom.outroKidX - mom.outroMomX;
      const mdz = mom.outroKidZ - mom.outroMomZ;
      const mDist = Math.hypot(mdx, mdz);
      if (mDist > 1.45) {
        const chaseStep = Math.min(mDist - 1.45, dt * 5.6);
        mom.outroMomX += (mdx / mDist) * chaseStep;
        mom.outroMomZ += (mdz / mDist) * chaseStep;
      }
      if (mDist > 0.05) {
        mom.outroYawMom = Math.atan2(-mdx, -mdz);
      }

      mom.runPhase += dt * 16;
      const ms = Math.sin(mom.runPhase);
      const momBob = Math.abs(Math.cos(mom.runPhase)) * 0.11;
      const momWorldDist = runner.dist - mom.outroMomZ;
      momMesh.position.set(mom.outroMomX, getTerrainHeight(momWorldDist) + momBob, mom.outroMomZ);
      momMesh.rotation.y = mom.outroYawMom;

      const mu = momMesh.userData;
      mu.footL.position.z = ms * 0.22;
      mu.footR.position.z = -ms * 0.22;
      mu.torsoPivot.rotation.x = -0.34;
      mu.leftArm.rotation.x = -ms * 0.85;
      // Waving the chappal furiously as she lunges & misses!
      mu.rightArm.rotation.x = -0.35 + Math.sin(mom.runPhase * 1.35) * 0.78;
      mu.chappalGroup.rotation.x = 0.45 + Math.sin(mom.runPhase * 1.35) * 0.65;

      // Dust clouds flying behind BOTH of them as they zig-zag across the dirt lane!
      if (Math.random() < dt * 14) {
        spawnDustPuff(mom.outroKidX, getTerrainHeight(kidWorldDist), mom.outroKidZ, 1, 0.48, 0.28);
        spawnDustPuff(mom.outroMomX, getTerrainHeight(momWorldDist), mom.outroMomZ, 1, 0.56, 0.32);
      }

      // Camera pulls slightly up & back to showcase the full comical zig-zag chase!
      const midX = (mom.outroKidX + mom.outroMomX) * 0.5;
      const midZ = (mom.outroKidZ + mom.outroMomZ) * 0.5;
      camera.position.x += (runner.x + midX * 0.25 - camera.position.x) * Math.min(1, dt * 3.5);
      camera.position.y += (gy + 3.4 - camera.position.y) * Math.min(1, dt * 3.5);
      camera.position.z += (4.8 - camera.position.z) * Math.min(1, dt * 3.5);
      camera.lookAt(midX, gy + 0.85, midZ);

      if (state === "outro" && outroTimer >= 2.5) {
        finishGameOver();
      }
      return;
    }

    // ==================== ACTIVE GAMEPLAY ====================
    elapsedPlay += dt;
    if (comboTimer > 0) {
      comboTimer -= dt;
      if (comboTimer <= 0) combo = 0;
    }

    const targetX = LANE_X[runner.lane];
    runner.x += (targetX - runner.x) * Math.min(1, dt * 13);
    runner.laneLean *= Math.pow(0.004, dt);

    // Uneven village terrain slope physics
    const slope = getTerrainSlope(runner.dist + 1.15);
    const slopeAccel = -slope * 13.5;
    const dirtFriction = 3.55 + runner.speed * 0.14;
    runner.speed += (slopeAccel - dirtFriction) * dt;
    if (runner.speed < 0) runner.speed = 0;

    runner.dist += runner.speed * dt;

    // Vertical jump physics
    runner.vy -= GRAVITY * dt;
    runner.y += runner.vy * dt;
    if (runner.y <= 0) {
      runner.y = 0;
      runner.vy = 0;
      runner.grounded = true;
      runner.coyote = 0.12;
    } else {
      runner.grounded = false;
      runner.coyote = Math.max(0, runner.coyote - dt);
    }

    runner.tyreVy -= GRAVITY * dt;
    runner.tyreY += runner.tyreVy * dt;
    if (runner.tyreY <= 0) {
      if (runner.tyreVy < -5.5) {
        runner.tyreVy = -runner.tyreVy * 0.22;
        spawnDustPuff(runner.x, getTerrainHeight(runner.dist + 1.15), -1.15, 5, 0.65, 0.45);
      } else {
        runner.tyreVy = 0;
      }
      runner.tyreY = 0;
    }

    runner.tyreAngle += (runner.speed / 0.5) * dt;
    runner.runPhase += dt * Math.max(4, runner.speed * 0.92);
    runner.stickSwing = Math.max(0, runner.stickSwing - dt * 5.6);

    // Rich continuous dust kicking up behind the slim tyre AND the kid's running feet!
    if (runner.speed > 5.5 && runner.tyreY < 0.08 && Math.random() < dt * 18) {
      spawnDustPuff(runner.x, getTerrainHeight(runner.dist + 1.15), -0.95, 1, 0.52, 0.25);
    }
    if (runner.speed > 6 && runner.grounded && Math.random() < dt * 11) {
      spawnDustPuff(runner.x - 0.42, getTerrainHeight(runner.dist), 0.1, 1, 0.42, 0.28);
    }

    // Balance & Wobble
    if (runner.speed < 9.5) {
      const deficit = (9.5 - runner.speed) / 9.5;
      runner.balance -= (20 + deficit * 52) * dt;
      runner.wobblePhase += dt * (9 + deficit * 10);
    } else {
      runner.balance = Math.min(100, runner.balance + 5 * dt);
      runner.wobblePhase += dt * 4;
    }

    if (runner.balance < 38 && hintTimer <= 0) {
      showHint("Tyre is wobbling! Tap SPACE / Click upward to keep it spinning!", 1.5);
    }

    if ((runner.balance <= 0 || runner.speed < 1.1) && elapsedPlay > 1.0) {
      startOutro(
        "TYRE TOPPLED",
        "Chakka Gir Gaya!",
        "The tyre lost spin on the uneven village lane and fell flat! Keep tapping SPACE / Click upward."
      );
      return;
    }

    // Obstacles & Collisions
    const tyreDist = runner.dist + 1.15;
    for (const obs of obstacles) {
      obs.animPhase += dt * 4.5;
      if (obs.type === "villager" || obs.type === "cow" || obs.type === "dog" || obs.type === "cart") {
        obs.dist += obs.walkSpeed * dt;
        // Subtle trail dust behind moving baggis and trotting dogs near the runner
        if ((obs.type === "cart" || (obs.type === "dog" && obs.walkSpeed !== 0)) && obs.dist > runner.dist - 2 && obs.dist < runner.dist + 26 && Math.random() < dt * (obs.type === "cart" ? 5 : 3)) {
          const dzObs = obs.dist - runner.dist;
          spawnDustPuff(obs.x + getCurveOffsetAt(obs.dist, runner.dist), getTerrainHeight(obs.dist), -dzObs, 1, obs.type === "cart" ? 0.62 : 0.35, 0.35);
        }
      }

      if (obs.type === "chicken" && !obs.scared && obs.dist - tyreDist < 12 && obs.dist > tyreDist - 1) {
        obs.scared = true;
        obs.jumpVy = 6.5;
        obs.vx = obs.x >= 0 ? 5.5 : -5.5;
        sound.playChickenCluck();
      }
      if (obs.scared) {
        obs.x += obs.vx * dt;
        obs.jumpVy -= 18 * dt;
        obs.jumpY = Math.max(0, obs.jumpY + obs.jumpVy * dt);
      }

      if (!obs.passed && tyreDist - 1.4 > obs.dist) {
        obs.passed = true;
        if (!obs.triggered) {
          if (obs.type === "cow") {
            score += 60;
            sound.playCowMoo();
          } else if (obs.type === "dog") {
            score += 40;
            sound.playDogBark();
          } else if (obs.type === "villager" || obs.type === "cart") {
            score += 50;
          }
        }
      }

      if (!obs.triggered && obs.type !== "chicken") {
        const dz = Math.abs(tyreDist - obs.dist);
        const dx = Math.abs(runner.x - obs.x);
        const hitLen = obs.type === "cart" ? 2.1 : 1.15;
        if (dz < hitLen && dx < obs.hitHalfW) {
          if (obs.type === "puddle") {
            if (runner.tyreY < 0.25) {
              obs.triggered = true;
              sound.playSplash();
              spawnDustPuff(runner.x, getTerrainHeight(obs.dist), -1.15, 10, 0.72, 0.65, 0x8bb0c4);
              runner.speed *= 0.56;
              runner.balance = Math.max(12, runner.balance - 24);
              shakeTime = 0.16;
              shakeMag = 0.14;
              // Splashing a mud puddle might attract Mom!
              if (!mom.active && Math.random() < 0.45) triggerMomChase();
            }
          } else if (obs.type === "stones") {
            if (runner.tyreY < obs.hitHeight - 0.08) {
              obs.triggered = true;
              sound.playTyreHit(1.3, false);
              spawnDustPuff(runner.x, getTerrainHeight(obs.dist), -1.15, 8, 0.7, 0.55);
              shakeTime = 0.2;
              shakeMag = 0.18;
              if (runner.speed < 8.5 || runner.balance < 32) {
                startOutro(
                  "STUMBLED ON STONES",
                  "Patthar Se Takra Gaya!",
                  "The tyre hit a pile of village bricks while moving too slowly and toppled over."
                );
                return;
              } else {
                runner.tyreVy = 5.2;
                runner.speed *= 0.68;
                runner.balance -= 24;
              }
            }
          } else if (obs.type === "dog") {
            if (runner.tyreY < obs.hitHeight - 0.08) {
              obs.triggered = true;
              sound.playDogBark();
              startOutro(
                "BUMPED A VILLAGE DOG",
                "Sheru Jaag Gaya!",
                "You rolled straight into a village dog! Switch lanes (← →) or High Flick (↑ / W) over it."
              );
              return;
            }
          } else if (obs.type === "cow") {
            if (runner.tyreY < obs.hitHeight - 0.15) {
              obs.triggered = true;
              sound.playCowMoo();
              startOutro(
                "BLOCKED BY A COW",
                "Gai Mata Raaste Mein!",
                "A calm village cow stood in your lane! Steer left/right (← →) or High Flick cleanly over her."
              );
              return;
            }
          } else if (obs.type === "villager") {
            if (runner.tyreY < obs.hitHeight - 0.15) {
              obs.triggered = true;
              sound.playTyreHit(1.2, false);
              startOutro(
                "BUMPED A VILLAGER",
                "Arre Dekh Ke Chala!",
                "You bumped into a villager walking down the lane! Weave around people with ← / →."
              );
              return;
            }
          } else if (obs.type === "cart") {
            if (runner.tyreY < obs.hitHeight - 0.15) {
              obs.triggered = true;
              sound.playTyreHit(1.4, false);
              startOutro(
                "HIT A BULLOCK CART",
                "Bailgaadi Se Takkar!",
                "A wooden village cart blocked that lane! Use ← / → (or A / D) to weave around it."
              );
              return;
            }
          }
        }
      }
    }

    // Collectibles
    for (const c of collectibles) {
      if (c.collected) continue;
      c.bobPhase += dt * 4.5;
      const dz = Math.abs(tyreDist - c.dist);
      const dx = Math.abs(runner.x - c.x);
      const dy = Math.abs(runner.tyreY + 0.55 - c.yOffset);
      if (dz < 1.4 && dx < 1.1 && dy < 1.1) {
        c.collected = true;
        c.mesh.visible = false;
        score += 50;
        runner.balance = Math.min(100, runner.balance + 14);
        sound.playCollect();
      }
    }

    // Distance & milestones
    const newDist = Math.max(0, Math.floor(runner.dist));
    if (newDist > distanceMeters) {
      score += (newDist - distanceMeters) * 2;
      distanceMeters = newDist;
      if (distanceMeters >= nextMilestoneM) {
        showHint(`${nextMilestoneM}m MILESTONE REACHED!`, 2.0);
        sound.playMilestone();
        nextMilestoneM += 100;
      }
    }

    populateProps(runner.dist + 122);
    spawnObstacles(runner.dist + 122);
    updateTerrainMeshes(runner.dist);
    syncWorldPositions(runner.dist);
    updateCharacterModels(dt);
    updateRivals(dt);
    updateMom(dt);

    // Dynamic Subway-Surfers camera: follows curves smoothly + dynamic speed FOV!
    const groundY = getTerrainHeight(runner.dist);
    const lookCurveX = getCurveOffsetAt(runner.dist + 16, runner.dist) * 0.45;
    const camTargetX = runner.x * 0.58 + 0.22;
    const camTargetY = groundY + 2.95 + runner.y * 0.35;
    const shakeX = shakeTime > 0 ? (Math.random() - 0.5) * shakeMag : 0;
    const shakeY = shakeTime > 0 ? (Math.random() - 0.5) * shakeMag : 0;

    camera.position.x += (camTargetX - camera.position.x) * Math.min(1, dt * 8);
    camera.position.y += (camTargetY - camera.position.y) * Math.min(1, dt * 9);
    camera.position.z = 4.65;
    camera.position.x += shakeX;
    camera.position.y += shakeY;

    // Dynamic speed FOV for exhilarating momentum!
    const targetFov = 52 + Math.min(10, runner.speed * 0.38);
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 5);
      camera.updateProjectionMatrix();
    }

    const lookAheadY = getTerrainHeight(runner.dist + 15) + 0.85;
    camera.lookAt(runner.x * 0.35 + 0.18 + lookCurveX, lookAheadY, -15);

    updateHUD();
  }

  function updateHUD() {
    hudDistance.textContent = `${distanceMeters} m`;
    hudScore.textContent = String(Math.floor(score));
    const kmh = runner ? Math.round(runner.speed * 2.4) : 0;
    hudSpeed.textContent = `${kmh} km/h`;
    const bal = runner ? Math.max(0, Math.min(100, runner.balance)) : 100;
    balanceBar.style.width = `${bal}%`;

    if (combo >= 2 && state === "playing") {
      comboBadge.textContent = `x${combo} RHYTHM!`;
      comboBadge.classList.remove("hidden");
    } else {
      comboBadge.classList.add("hidden");
    }
  }

  let lastTs = performance.now();
  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    updateMomSpeech(dt);
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }

  // ==================== INPUT & UI EVENTS ====================

  function handleResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener("resize", handleResize);
  window.addEventListener("orientationchange", () => setTimeout(handleResize, 120));

  function startGame() {
    sound.ensureContext();
    sound.playUIClick();
    sound.setMusicMode("off");
    sound.playIntroRiser();
    resetGame();
    state = "intro"; // Play the lively intro animation before full control!
    if (introOverlay) introOverlay.classList.add("hidden");
    startOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    gameoverOverlay.classList.add("hidden");
    hudEl.classList.add("hidden");
    touchControlsEl.classList.add("hidden");
  }

  function togglePause() {
    if (state === "playing") {
      state = "paused";
      sound.playPause(true);
      sound.setMusicMode("paused");
      pauseOverlay.classList.remove("hidden");
    } else if (state === "paused") {
      state = "playing";
      sound.playPause(false);
      sound.setMusicMode(mom.active ? "chase" : "play");
      pauseOverlay.classList.add("hidden");
      lastTs = performance.now();
    }
  }

  // Unlock menu folk music on first interaction in menu
  function unlockMenuMusic() {
    if (state === "menu") {
      sound.setMusicMode("menu");
    }
  }
  if (introOverlay) introOverlay.addEventListener("pointerdown", unlockMenuMusic, { once: true });
  startOverlay.addEventListener("pointerdown", unlockMenuMusic, { once: true });

  if (btnIntroPlay) btnIntroPlay.addEventListener("click", startGame);
  if (btnIntroControls) {
    btnIntroControls.addEventListener("click", () => {
      sound.playUIClick();
      introOverlay.classList.add("hidden");
      startOverlay.classList.remove("hidden");
    });
  }
  btnStart.addEventListener("click", startGame);
  btnRestart.addEventListener("click", startGame);
  btnBookWant.addEventListener("click", () => {
    gameoverChoiceMade = true;
    sound.playUIClick();
    choiceNote.classList.add("hidden");
    btnRestart.classList.remove("hidden");
  });
  btnBookLater.addEventListener("click", () => {
    gameoverChoiceMade = true;
    startGame();
  });
  btnRestartPause.addEventListener("click", startGame);
  btnResume.addEventListener("click", togglePause);
  btnPause.addEventListener("click", togglePause);

  btnSound.addEventListener("click", () => {
    sound.setMuted(!sound.muted);
    btnSound.textContent = sound.muted ? "🔇" : "🔊";
    if (!sound.muted) sound.playUIClick();
  });

  btnLeft.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    switchLane(-1);
  });
  btnRight.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    switchLane(1);
  });
  btnHit.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    performStickHit(false);
  });
  btnFlick.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    performStickHit(true);
  });

  function fastDrop() {
    if (state !== "playing" || runner.toppled) return;
    if (!runner.grounded || runner.y > 0.08 || runner.tyreY > 0.08) {
      runner.vy = Math.min(runner.vy, -18);
      runner.tyreVy = Math.min(runner.tyreVy, -19);
      sound.playWhoosh(0.75);
    }
  }

  // Mobile-friendly Tap + Instant Swipe Gestures (Left / Right / Up / Down)
  const SWIPE_THRESHOLD = 26;
  let activePointer = null;

  canvas.addEventListener("pointerdown", (e) => {
    if (state !== "playing") return;
    e.preventDefault();
    if (e.button === 2) {
      performStickHit(true);
      return;
    }
    if (activePointer !== null) return;
    activePointer = { id: e.pointerId, x: e.clientX, y: e.clientY, swiped: false };
    try { canvas.setPointerCapture(e.pointerId); } catch {}
  });

  canvas.addEventListener("pointermove", (e) => {
    if (state !== "playing" || !activePointer || e.pointerId !== activePointer.id) return;
    if (activePointer.swiped) return;
    const dx = e.clientX - activePointer.x;
    const dy = e.clientY - activePointer.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (Math.max(absX, absY) >= SWIPE_THRESHOLD) {
      activePointer.swiped = true;
      if (absX > absY) {
        switchLane(dx > 0 ? 1 : -1);
      } else if (dy < 0) {
        performStickHit(true);
      } else {
        fastDrop();
      }
    }
  });

  function endPointerGesture(e) {
    if (!activePointer || e.pointerId !== activePointer.id) return;
    const wasTap = !activePointer.swiped;
    activePointer = null;
    if (state === "playing" && wasTap) {
      performStickHit(false);
    }
  }

  canvas.addEventListener("pointerup", endPointerGesture);
  canvas.addEventListener("pointercancel", () => { activePointer = null; });

  // Prevent browser pull-to-refresh / scroll / pinch-zoom during play
  canvas.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  window.addEventListener("keydown", (e) => {
    if (e.repeat) return;

    if (e.code === "Space") {
      e.preventDefault();
      if (state === "menu" || (state === "gameover" && gameoverChoiceMade)) {
        startGame();
      } else if (state === "playing") {
        performStickHit(false);
      }
    } else if (e.code === "ArrowUp" || e.code === "KeyW") {
      e.preventDefault();
      if (state === "playing") performStickHit(true);
    } else if (e.code === "ArrowDown" || e.code === "KeyS") {
      e.preventDefault();
      if (state === "playing") fastDrop();
    } else if (e.code === "ArrowLeft" || e.code === "KeyA") {
      e.preventDefault();
      if (state === "playing") switchLane(-1);
    } else if (e.code === "ArrowRight" || e.code === "KeyD") {
      e.preventDefault();
      if (state === "playing") switchLane(1);
    } else if (e.code === "KeyP" || e.code === "Escape") {
      if (state === "playing" || state === "paused") togglePause();
    }
  });

  // Initial menu backdrop
  populateProps(122);
  updateTerrainMeshes(0);
  syncWorldPositions(0);
  requestAnimationFrame(loop);
})();
