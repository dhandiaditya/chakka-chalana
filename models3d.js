// Realistic Stylized 3D Textures & Indian Village Models (Three.js)
(function () {
  const THREE = window.THREE;

  // ==================== PROCEDURAL REALISTIC TEXTURES ====================

  function createRoadTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    // Rich sun-baked Indian village kaccha rasta with organic grass verges
    const baseGrad = ctx.createLinearGradient(0, 0, 512, 0);
    baseGrad.addColorStop(0.0, "#647a2f");
    baseGrad.addColorStop(0.06, "#85713c");
    baseGrad.addColorStop(0.13, "#b98650");
    baseGrad.addColorStop(0.28, "#c8965f");
    baseGrad.addColorStop(0.5, "#d2a26b");
    baseGrad.addColorStop(0.72, "#c8965f");
    baseGrad.addColorStop(0.87, "#b98650");
    baseGrad.addColorStop(0.94, "#85713c");
    baseGrad.addColorStop(1.0, "#647a2f");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Organic compacted bullock-cart & cycle wheel ruts along the 3 lanes
    [116, 256, 396].forEach((cx) => {
      const rutGrad = ctx.createLinearGradient(cx - 38, 0, cx + 38, 0);
      rutGrad.addColorStop(0, "rgba(104, 66, 32, 0)");
      rutGrad.addColorStop(0.22, "rgba(104, 66, 32, 0.22)");
      rutGrad.addColorStop(0.5, "rgba(240, 205, 155, 0.14)");
      rutGrad.addColorStop(0.78, "rgba(104, 66, 32, 0.22)");
      rutGrad.addColorStop(1, "rgba(104, 66, 32, 0)");
      ctx.fillStyle = rutGrad;
      ctx.fillRect(cx - 38, 0, 76, 512);
    });

    // Subtle dry grass tufts along edges & lane margins
    for (let i = 0; i < 240; i++) {
      const edge = Math.random() < 0.7;
      const x = edge
        ? Math.random() < 0.5
          ? Math.random() * 58
          : 454 + Math.random() * 58
        : Math.random() < 0.5
        ? 180 + (Math.random() - 0.5) * 18
        : 332 + (Math.random() - 0.5) * 18;
      const y = Math.random() * 512;
      ctx.fillStyle = Math.random() > 0.4 ? "rgba(96, 122, 42, 0.45)" : "rgba(156, 140, 62, 0.35)";
      ctx.beginPath();
      ctx.ellipse(x, y, 2.5 + Math.random() * 3.5, 5 + Math.random() * 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine dusty clay grains, sun cracks & small pebbles
    for (let i = 0; i < 2600; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 0.8 + Math.random() * 2.2;
      ctx.fillStyle =
        Math.random() > 0.52
          ? "rgba(82, 50, 24, 0.17)"
          : "rgba(255, 232, 196, 0.18)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 16);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createFieldTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#5f7c2e";
    ctx.fillRect(0, 0, 256, 256);

    // Furrowed farmland strips + mustard (sarson) flower blooms
    for (let y = 0; y < 256; y += 16) {
      ctx.fillStyle = y % 32 === 0 ? "rgba(74, 102, 34, 0.35)" : "rgba(116, 142, 48, 0.25)";
      ctx.fillRect(0, y, 256, 8);
    }
    for (let i = 0; i < 650; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const r = 2 + Math.random() * 6;
      ctx.fillStyle =
        Math.random() < 0.30
          ? "rgba(235, 192, 48, 0.45)"
          : Math.random() < 0.65
          ? "rgba(72, 104, 34, 0.42)"
          : "rgba(142, 166, 58, 0.35)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 22);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createRoofTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#9e4126";
    ctx.fillRect(0, 0, 256, 256);

    // Overlapping clay khaprail (terracotta) tiles
    for (let y = 0; y < 256; y += 18) {
      ctx.fillStyle = y % 36 === 0 ? "rgba(70, 24, 12, 0.25)" : "rgba(255, 175, 120, 0.12)";
      ctx.fillRect(0, y, 256, 6);
      for (let x = 0; x < 256; x += 22) {
        ctx.strokeStyle = "rgba(65, 22, 10, 0.35)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x + 11, y + 14, 10, 0, Math.PI);
        ctx.stroke();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 2);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createPlasterWallTexture(baseHex, trimHex) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle hand-plastered stucco mottling
    for (let i = 0; i < 500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.06)" : "rgba(90,55,25,0.06)";
      ctx.beginPath();
      ctx.arc(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 14, 0, Math.PI * 2);
      ctx.fill();
    }

    // Traditional earthy lower skirting band (geru / mud trim)
    ctx.fillStyle = trimHex;
    ctx.fillRect(0, 204, 256, 52);
    // Thin decorative folk stripe
    ctx.fillStyle = "rgba(255, 245, 225, 0.6)";
    ctx.fillRect(0, 198, 256, 5);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createDustTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
    g.addColorStop(0.0, "rgba(242, 206, 152, 0.85)");
    g.addColorStop(0.45, "rgba(216, 172, 114, 0.45)");
    g.addColorStop(1.0, "rgba(195, 148, 92, 0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // ==================== SHARED MATERIALS ====================

  const mats = {};
  function initMaterials() {
    if (mats._ready) return mats;
    mats._ready = true;

    mats.road = new THREE.MeshStandardMaterial({
      map: createRoadTexture(),
      roughness: 0.94,
      metalness: 0.02,
    });
    mats.field = new THREE.MeshStandardMaterial({
      map: createFieldTexture(),
      roughness: 0.96,
    });
    mats.roofTile = new THREE.MeshStandardMaterial({
      map: createRoofTexture(),
      roughness: 0.84,
    });
    mats.thatch = new THREE.MeshStandardMaterial({ color: 0xb68642, roughness: 0.95 });
    mats.wallOchre = new THREE.MeshStandardMaterial({
      map: createPlasterWallTexture("#e2be8f", "#9b653c"),
      roughness: 0.9,
    });
    mats.wallCream = new THREE.MeshStandardMaterial({
      map: createPlasterWallTexture("#f0e3cc", "#b35838"),
      roughness: 0.88,
    });
    mats.wallBlue = new THREE.MeshStandardMaterial({
      map: createPlasterWallTexture("#b8d4e3", "#5c7a8c"),
      roughness: 0.88,
    });
    mats.dustTex = createDustTexture();

    mats.woodDark = new THREE.MeshStandardMaterial({ color: 0x563319, roughness: 0.88 });
    mats.woodMid = new THREE.MeshStandardMaterial({ color: 0x8a5429, roughness: 0.84 });
    mats.bamboo = new THREE.MeshStandardMaterial({ color: 0xdab05e, roughness: 0.62 });
    mats.bark = new THREE.MeshStandardMaterial({ color: 0x4f321c, roughness: 0.94 });
    mats.foliage1 = new THREE.MeshStandardMaterial({ color: 0x2f6328, roughness: 0.88 });
    mats.foliage2 = new THREE.MeshStandardMaterial({ color: 0x457f34, roughness: 0.84 });
    mats.foliage3 = new THREE.MeshStandardMaterial({ color: 0x5c963d, roughness: 0.84 });
    mats.palmFrond = new THREE.MeshStandardMaterial({ color: 0x3f752e, roughness: 0.82, side: THREE.DoubleSide });

    mats.rubber = new THREE.MeshStandardMaterial({ color: 0x1b1a19, roughness: 0.74, metalness: 0.08 });
    mats.rubberEdge = new THREE.MeshStandardMaterial({ color: 0x363533, roughness: 0.72 });
    mats.chalk = new THREE.MeshStandardMaterial({ color: 0xeae7e1, roughness: 0.85 });

    mats.skin = new THREE.MeshStandardMaterial({ color: 0xa4623d, roughness: 0.7 });
    mats.skinWarm = new THREE.MeshStandardMaterial({ color: 0x995835, roughness: 0.72 });
    mats.hair = new THREE.MeshStandardMaterial({ color: 0x171514, roughness: 0.84 });
    mats.kurtaOrange = new THREE.MeshStandardMaterial({ color: 0xeb5a1c, roughness: 0.78 });
    mats.kurtaBlue = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.78 });
    mats.kurtaGreen = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.78 });
    mats.kurtaYellow = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.78 });
    mats.kurtaWhite = new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.8 });
    mats.kurtaTrim = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.7 });
    mats.shorts = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.82 });
    mats.shortsBrown = new THREE.MeshStandardMaterial({ color: 0x4a3525, roughness: 0.84 });
    mats.chappal = new THREE.MeshStandardMaterial({ color: 0x3d2211, roughness: 0.88 });
    mats.momChappal = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.65 }); // Classic blue-white Hawaii chappal!
    mats.sareePink = new THREE.MeshStandardMaterial({ color: 0xd92662, roughness: 0.72 });
    mats.sareeTeal = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.74 });
    mats.sareeGold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.55 });

    mats.hay = new THREE.MeshStandardMaterial({ color: 0xdba948, roughness: 0.95 });
    mats.brick = new THREE.MeshStandardMaterial({ color: 0xb24a2b, roughness: 0.9 });
    mats.stone = new THREE.MeshStandardMaterial({ color: 0x7c7670, roughness: 0.92 });
    mats.clayPot = new THREE.MeshStandardMaterial({ color: 0xb4532a, roughness: 0.75 });
    mats.puddleWater = new THREE.MeshStandardMaterial({ color: 0x5a7c8f, roughness: 0.12, metalness: 0.38 });
    mats.puddleMud = new THREE.MeshStandardMaterial({ color: 0x593b22, roughness: 0.92 });

    mats.cowWhite = new THREE.MeshStandardMaterial({ color: 0xf4ede2, roughness: 0.82 });
    mats.cowBrown = new THREE.MeshStandardMaterial({ color: 0xb87644, roughness: 0.82 });
    mats.muzzle = new THREE.MeshStandardMaterial({ color: 0xd8a397, roughness: 0.75 });
    mats.horn = new THREE.MeshStandardMaterial({ color: 0x614b3a, roughness: 0.6 });
    mats.redAccent = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6 });
    mats.gold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.5 });
    mats.dogTan = new THREE.MeshStandardMaterial({ color: 0xc58646, roughness: 0.86 });
    mats.dogDark = new THREE.MeshStandardMaterial({ color: 0x7a4a21, roughness: 0.88 });
    mats.mango = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0x78350f,
      emissiveIntensity: 0.32,
      roughness: 0.25,
    });
    mats.marigold1 = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.65 });
    mats.marigold2 = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.65 });
    mats.windowBlue = new THREE.MeshStandardMaterial({ color: 0x2c4a63, roughness: 0.55 });
    mats.metal = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.6 });

    const loader = new THREE.TextureLoader();
    const bookTex = loader.load("book-cover.jpg");
    bookTex.colorSpace = THREE.SRGBColorSpace;
    mats.bookCover = new THREE.MeshStandardMaterial({ map: bookTex, roughness: 0.55 });
    return mats;
  }

  function enableShadows(obj) {
    obj.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return obj;
  }

  // ==================== SLIM REALISTIC BICYCLE TYRE ====================

  function createTyreMesh() {
    initMaterials();
    const root = new THREE.Group();
    const spinGroup = new THREE.Group();

    // Realistic slim Indian bicycle tyre (Atlas/Hercules style — NOT thick like a car tyre!)
    const tyreRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.49, 0.036, 14, 40),
      mats.rubber
    );
    tyreRing.rotation.y = Math.PI / 2;
    spinGroup.add(tyreRing);

    // Thin inner bead lip
    const innerBead = new THREE.Mesh(
      new THREE.TorusGeometry(0.452, 0.012, 8, 36),
      mats.rubberEdge
    );
    innerBead.rotation.y = Math.PI / 2;
    spinGroup.add(innerBead);

    // Subtle slim rubber tread ribs + 1 chalk mark so spin is crisp and readable
    const treadGeo = new THREE.BoxGeometry(0.068, 0.016, 0.042);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const tread = new THREE.Mesh(treadGeo, i === 0 ? mats.chalk : mats.rubberEdge);
      tread.position.set(0, Math.sin(a) * 0.526, Math.cos(a) * 0.526);
      tread.rotation.x = -a;
      spinGroup.add(tread);
    }

    spinGroup.position.y = 0.528;
    root.add(spinGroup);
    root.userData.spinGroup = spinGroup;
    return enableShadows(root);
  }

  // ==================== REALISTIC ARTICULATED BOY (PLAYER & RIVALS) ====================

  function createBoyMesh(shirtMat, shortsMat) {
    initMaterials();
    const root = new THREE.Group();
    const sMat = shirtMat || mats.kurtaOrange;
    const pMat = shortsMat || mats.shorts;

    const hips = new THREE.Group();
    hips.position.set(0, 0.72, 0);
    root.add(hips);

    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.20, 0.22), pMat);
    pelvis.position.y = -0.02;
    hips.add(pelvis);

    function makeLeg(sideX) {
      const hipPivot = new THREE.Group();
      hipPivot.position.set(sideX, -0.07, 0);

      const shortLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.07, 0.22, 10), pMat);
      shortLeg.position.y = -0.10;
      hipPivot.add(shortLeg);

      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.052, 0.24, 10), mats.skin);
      thigh.position.y = -0.25;
      hipPivot.add(thigh);

      const kneePivot = new THREE.Group();
      kneePivot.position.y = -0.35;
      hipPivot.add(kneePivot);

      const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), mats.skin);
      kneePivot.add(kneeCap);

      const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.04, 0.30, 10), mats.skin);
      calf.position.y = -0.15;
      kneePivot.add(calf);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.055, 0.21), mats.chappal);
      foot.position.set(0, -0.31, -0.05);
      kneePivot.add(foot);

      return { hipPivot, kneePivot };
    }

    const leftLeg = makeLeg(-0.095);
    const rightLeg = makeLeg(0.095);
    hips.add(leftLeg.hipPivot, rightLeg.hipPivot);

    // Upright natural running torso
    const torsoPivot = new THREE.Group();
    torsoPivot.position.set(0, 0.06, 0);
    torsoPivot.rotation.x = -0.08;
    hips.add(torsoPivot);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.185, 0.52, 14), sMat);
    torso.position.y = 0.27;
    torsoPivot.add(torso);

    const trim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.195, 0.045, 14), mats.kurtaTrim);
    trim.position.y = 0.04;
    torsoPivot.add(trim);

    // Head upright looking forward
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.60, 0.01);
    headPivot.rotation.x = 0.06;
    torsoPivot.add(headPivot);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.1, 10), mats.skin);
    neck.position.y = -0.04;
    headPivot.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.158, 16, 14), mats.skin);
    head.position.y = 0.11;
    headPivot.add(head);

    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.167, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62),
      mats.hair
    );
    hair.position.set(0, 0.12, 0.015);
    hair.rotation.x = 0.18;
    headPivot.add(hair);

    const earGeo = new THREE.SphereGeometry(0.035, 8, 8);
    const earL = new THREE.Mesh(earGeo, mats.skin);
    earL.position.set(-0.155, 0.10, 0);
    const earR = new THREE.Mesh(earGeo, mats.skin);
    earR.position.set(0.155, 0.10, 0);
    headPivot.add(earL, earR);

    // Left arm
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.20, 0.47, 0);
    torsoPivot.add(leftArm);
    leftArm.add(new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), sMat));
    const lSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.055, 0.16, 10), sMat);
    lSleeve.position.y = -0.08;
    leftArm.add(lSleeve);
    const lForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.038, 0.34, 10), mats.skin);
    lForearm.position.set(0, -0.30, -0.04);
    lForearm.rotation.x = 0.35;
    leftArm.add(lForearm);

    // Right arm holding a SHORT realistic bamboo stick right next to the tyre's lower-back rim!
    const rightArm = new THREE.Group();
    rightArm.position.set(0.20, 0.47, -0.04);
    torsoPivot.add(rightArm);
    rightArm.add(new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), sMat));
    const rSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.055, 0.16, 10), sMat);
    rSleeve.position.y = -0.08;
    rightArm.add(rSleeve);

    const rUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.040, 0.24, 10), mats.skin);
    rUpper.position.set(0.04, -0.23, -0.08);
    rUpper.rotation.x = 0.42;
    rUpper.rotation.z = 0.20;
    rightArm.add(rUpper);

    const stickPivot = new THREE.Group();
    stickPivot.position.set(0.09, -0.35, -0.17);
    rightArm.add(stickPivot);

    stickPivot.add(new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), mats.skin));

    // Short bamboo stick (~0.22m), overhand grip angled diagonally forward-and-left (~45°) like the reference pose
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.22, 8), mats.bamboo);
    stick.position.set(-0.06, 0.01, -0.065);
    stick.rotation.set(Math.PI * 0.46, 0, Math.PI * 0.24);
    stickPivot.add(stick);

    const nodeGeo = new THREE.TorusGeometry(0.014, 0.003, 6, 10);
    [-0.06, 0.01, 0.07].forEach((off) => {
      const node = new THREE.Mesh(nodeGeo, mats.woodDark);
      node.position.y = off;
      node.rotation.x = Math.PI / 2;
      stick.add(node);
    });

    root.userData = {
      hips,
      torsoPivot,
      headPivot,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      stickPivot,
      stick,
    };
    return enableShadows(root);
  }

  // ==================== MOM CHASING WITH CHAPPAL IN HAND! ====================

  function createMomMesh() {
    initMaterials();
    const root = new THREE.Group();

    const hips = new THREE.Group();
    hips.position.set(0, 0.78, 0);
    root.add(hips);

    // Flowing colorful saree skirt (draped lower half)
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.30, 0.78, 14), mats.sareePink);
    skirt.position.y = -0.38;
    hips.add(skirt);

    const goldBorder = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.31, 0.08, 14), mats.sareeGold);
    goldBorder.position.y = -0.73;
    hips.add(goldBorder);

    // Running feet peeking below saree
    const footL = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 0.22), mats.skinWarm);
    footL.position.set(-0.10, -0.76, 0);
    const footR = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 0.22), mats.skinWarm);
    footR.position.set(0.10, -0.76, 0);
    hips.add(footL, footR);

    // Torso leaning forward in determined chase!
    const torsoPivot = new THREE.Group();
    torsoPivot.position.set(0, 0.04, 0);
    torsoPivot.rotation.x = -0.25;
    hips.add(torsoPivot);

    const blouse = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.48, 12), mats.sareePink);
    blouse.position.y = 0.24;
    torsoPivot.add(blouse);

    // Saree pallu draped diagonally across shoulder
    const pallu = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.08), mats.sareeGold);
    pallu.position.set(-0.04, 0.26, 0.14);
    pallu.rotation.z = 0.38;
    torsoPivot.add(pallu);

    // Head + hair bun (juda)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), mats.skinWarm);
    head.position.set(0, 0.62, 0);
    torsoPivot.add(head);

    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.65), mats.hair);
    hair.position.set(0, 0.63, 0.02);
    torsoPivot.add(hair);

    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), mats.hair);
    bun.position.set(0, 0.58, 0.18);
    torsoPivot.add(bun);

    // Left arm pumping while running
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.22, 0.44, 0);
    torsoPivot.add(leftArm);
    const lArmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.042, 0.44, 8), mats.skinWarm);
    lArmMesh.position.y = -0.20;
    leftArm.add(lArmMesh);

    // RIGHT ARM RAISED HIGH WAVING A CHAPPAL (SLIPPER)!
    const rightArm = new THREE.Group();
    rightArm.position.set(0.22, 0.44, 0);
    torsoPivot.add(rightArm);

    const rArmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.46, 8), mats.skinWarm);
    rArmMesh.position.set(0.02, 0.20, -0.06);
    rArmMesh.rotation.x = -0.35;
    rightArm.add(rArmMesh);

    // Classic Blue/White Hawaii Chappal in Mom's raised hand!
    const chappalGroup = new THREE.Group();
    chappalGroup.position.set(0.04, 0.46, -0.14);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.035, 0.30), mats.kurtaWhite);
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 6, 10, Math.PI), mats.momChappal);
    strap.position.set(0, 0.02, -0.03);
    const blueTop = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.01, 0.28), mats.momChappal);
    blueTop.position.y = 0.02;
    chappalGroup.add(sole, blueTop, strap);
    chappalGroup.rotation.x = 0.6;
    rightArm.add(chappalGroup);

    root.userData = { hips, torsoPivot, footL, footR, leftArm, rightArm, chappalGroup };
    return enableShadows(root);
  }

  // ==================== VILLAGE PEOPLE (WALKING OBSTACLES & BYSTANDERS) ====================

  function createVillagerMesh(isWoman) {
    initMaterials();
    const g = new THREE.Group();

    const legGeo = new THREE.CylinderGeometry(0.065, 0.055, 0.72, 8);
    const legL = new THREE.Group();
    legL.position.set(-0.11, 0.72, 0);
    const legLMesh = new THREE.Mesh(legGeo, isWoman ? mats.sareeTeal : mats.kurtaWhite);
    legLMesh.position.y = -0.36;
    legL.add(legLMesh);

    const legR = new THREE.Group();
    legR.position.set(0.11, 0.72, 0);
    const legRMesh = new THREE.Mesh(legGeo, isWoman ? mats.sareeTeal : mats.kurtaWhite);
    legRMesh.position.y = -0.36;
    legR.add(legRMesh);

    let skirt = null;
    if (isWoman) {
      skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.80, 12), mats.sareeTeal);
      skirt.position.y = 0.40;
      g.add(skirt);
    } else {
      g.add(legL, legR);
    }

    const torso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.21, 0.60, 12),
      isWoman ? mats.sareeTeal : mats.kurtaWhite
    );
    torso.position.y = 1.05;
    g.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), mats.skinWarm);
    head.position.y = 1.50;
    g.add(head);

    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.168, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), mats.hair);
    hair.position.y = 1.52;
    g.add(hair);

    // Shoulder-pivoted arms so they swing naturally
    const armGeo = new THREE.CylinderGeometry(0.05, 0.044, 0.46, 8);
    const armL = new THREE.Group();
    armL.position.set(-0.25, 1.30, 0);
    const armLMesh = new THREE.Mesh(armGeo, mats.skinWarm);
    armLMesh.position.y = -0.22;
    armL.add(armLMesh);

    const armR = new THREE.Group();
    armR.position.set(0.25, 1.30, 0);
    const armRMesh = new THREE.Mesh(armGeo, mats.skinWarm);
    armRMesh.position.y = -0.22;
    armR.add(armRMesh);
    g.add(armL, armR);

    if (isWoman) {
      // Clay water pot (matka) balanced on head!
      const matka = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), mats.clayPot);
      matka.position.set(0, 1.82, 0);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.10, 0.025, 8, 12), mats.clayPot);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(0, 1.99, 0);
      g.add(matka, rim);
      // Right arm raised gracefully to steady the matka
      armR.rotation.z = 2.45;
    } else {
      // Village uncle wearing a festive saffron/white gamcha + wooden walking stick attached to right arm
      const gamcha = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.54, 0.42), mats.kurtaOrange);
      gamcha.position.set(-0.15, 1.12, 0);
      g.add(gamcha);
      const cane = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.05, 6), mats.woodDark);
      cane.position.set(0.07, -0.78, 0.12);
      armR.add(cane);
    }

    g.userData = { legL, legR, armL, armR, skirt, isWoman };
    return enableShadows(g);
  }

  // ==================== VILLAGE ANIMALS & OBSTACLES ====================

  function createCowMesh() {
    initMaterials();
    const g = new THREE.Group();
    const coat = Math.random() < 0.6 ? mats.cowWhite : mats.cowBrown;

    const legGeo = new THREE.CylinderGeometry(0.085, 0.068, 0.74, 10);
    const legs = [];
    [[-0.28, 0.45], [0.28, 0.45], [-0.28, -0.45], [0.28, -0.45]].forEach(([lx, lz]) => {
      const pivot = new THREE.Group();
      pivot.position.set(lx, 0.74, lz);
      const leg = new THREE.Mesh(legGeo, coat);
      leg.position.y = -0.37;
      pivot.add(leg);
      g.add(pivot);
      legs.push(pivot);
    });
    g.userData.legs = legs;

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.64, 1.38), coat);
    body.position.set(0, 0.92, 0);
    g.add(body);

    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), coat);
    hump.position.set(0, 1.28, 0.28);
    g.add(hump);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.40, 0.46), coat);
    head.position.set(0, 1.08, 0.84);
    head.rotation.x = 0.2;
    g.add(head);

    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.20, 0.20), mats.muzzle);
    muzzle.position.set(0, 0.96, 1.07);
    g.add(muzzle);

    const hornGeo = new THREE.ConeGeometry(0.05, 0.34, 8);
    const hornL = new THREE.Mesh(hornGeo, mats.horn);
    hornL.position.set(-0.22, 1.38, 0.82);
    hornL.rotation.z = 0.5;
    const hornR = new THREE.Mesh(hornGeo, mats.horn);
    hornR.position.set(0.22, 1.38, 0.82);
    hornR.rotation.z = -0.5;
    g.add(hornL, hornR);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.038, 8, 16), mats.redAccent);
    collar.position.set(0, 0.98, 0.65);
    g.add(collar);
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), mats.gold);
    bell.position.set(0, 0.73, 0.72);
    g.add(bell);

    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, 0.62, 6), mats.horn);
    tail.position.set(0, 0.84, -0.74);
    tail.rotation.x = -0.25;
    g.add(tail);
    g.userData.tail = tail;

    return enableShadows(g);
  }

  function createDogMesh(sleeping) {
    initMaterials();
    const g = new THREE.Group();
    const coat = Math.random() < 0.55 ? mats.dogTan : mats.dogDark;

    if (sleeping) {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), coat);
      body.scale.set(1.25, 0.62, 1.0);
      body.position.set(0, 0.21, 0);
      g.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), coat);
      head.position.set(-0.24, 0.22, 0.22);
      g.add(head);
      g.userData.sleeping = true;
    } else {
      const legGeo = new THREE.CylinderGeometry(0.05, 0.042, 0.36, 8);
      const legs = [];
      [[-0.14, 0.22], [0.14, 0.22], [-0.14, -0.22], [0.14, -0.22]].forEach(([lx, lz]) => {
        const pivot = new THREE.Group();
        pivot.position.set(lx, 0.36, lz);
        const leg = new THREE.Mesh(legGeo, coat);
        leg.position.y = -0.18;
        pivot.add(leg);
        g.add(pivot);
        legs.push(pivot);
      });
      g.userData.legs = legs;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.64), coat);
      body.position.set(0, 0.46, 0);
      g.add(body);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.28), coat);
      head.position.set(0, 0.62, 0.36);
      g.add(head);
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.16), mats.dogDark);
      snout.position.set(0, 0.56, 0.53);
      g.add(snout);
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.02, 0.34, 6), coat);
      tail.position.set(0, 0.66, -0.36);
      tail.rotation.x = -0.6;
      g.add(tail);
      g.userData.tail = tail;
    }
    return enableShadows(g);
  }

  function createCartMesh() {
    initMaterials();
    const g = new THREE.Group();

    // Two rotating wooden spoked wheels
    const wheels = [];
    [-0.76, 0.76].forEach((wx) => {
      const wheelGroup = new THREE.Group();
      wheelGroup.position.set(wx, 0.56, -0.2);
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.055, 8, 18), mats.woodDark);
      wheel.rotation.y = Math.PI / 2;
      wheelGroup.add(wheel);
      for (let i = 0; i < 4; i++) {
        const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.04, 6), mats.woodMid);
        spoke.rotation.x = (i / 4) * Math.PI;
        wheelGroup.add(spoke);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 8), mats.woodDark);
      hub.rotation.z = Math.PI / 2;
      wheelGroup.add(hub);
      g.add(wheelGroup);
      wheels.push(wheelGroup);
    });
    g.userData.wheels = wheels;

    // Wooden baggi bed & side rails
    const bed = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.38, 1.95), mats.woodMid);
    bed.position.set(0, 0.80, -0.2);
    g.add(bed);
    [-0.63, 0.63].forEach((rx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 1.95), mats.woodDark);
      rail.position.set(rx, 1.12, -0.2);
      g.add(rail);
    });

    // Hay load piled at the back of the baggi
    const hay = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), mats.hay);
    hay.scale.set(0.90, 0.66, 1.02);
    hay.position.set(0, 1.32, -0.58);
    g.add(hay);

    // Human driver seated at the front of the baggi holding the reins!
    const driver = new THREE.Group();
    driver.position.set(0, 1.0, 0.42);
    const dLegs = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.42), mats.shortsBrown);
    dLegs.position.set(0, 0.11, 0.14);
    const dTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.52, 10), mats.kurtaWhite);
    dTorso.position.set(0, 0.44, 0);
    const dGamcha = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.46, 0.36), mats.kurtaOrange);
    dGamcha.position.set(-0.14, 0.46, 0);
    const dHead = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), mats.skinWarm);
    dHead.position.set(0, 0.84, 0.02);
    const pagdi = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.06, 8, 14), mats.kurtaOrange);
    pagdi.rotation.x = Math.PI / 2;
    pagdi.position.set(0, 0.92, 0.02);
    const pagdiTop = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mats.kurtaOrange);
    pagdiTop.scale.set(1, 0.55, 1);
    pagdiTop.position.set(0, 0.95, 0.02);
    const dArmGeo = new THREE.CylinderGeometry(0.044, 0.038, 0.42, 8);
    const dArmL = new THREE.Mesh(dArmGeo, mats.skinWarm);
    dArmL.position.set(-0.22, 0.48, 0.18);
    dArmL.rotation.x = Math.PI * 0.36;
    const dArmR = new THREE.Mesh(dArmGeo, mats.skinWarm);
    dArmR.position.set(0.22, 0.48, 0.18);
    dArmR.rotation.x = Math.PI * 0.36;
    driver.add(dLegs, dTorso, dGamcha, dHead, pagdi, pagdiTop, dArmL, dArmR);
    g.add(driver);
    g.userData.driver = driver;

    // Wooden yoke shafts extending forward to the ox
    [-0.44, 0.44].forEach((sx) => {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.042, 1.95, 6), mats.woodDark);
      shaft.rotation.x = Math.PI / 2;
      shaft.position.set(sx, 0.86, 1.48);
      g.add(shaft);
    });
    const yoke = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 0.10), mats.woodDark);
    yoke.position.set(0, 1.08, 2.38);
    g.add(yoke);

    // Reins from driver's hands to ox collar
    [-0.18, 0.18].forEach((rx) => {
      const rein = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.65, 5), mats.horn);
      rein.rotation.x = Math.PI * 0.45;
      rein.position.set(rx, 1.24, 1.48);
      g.add(rein);
    });

    // Ox (Bull) harnessed in front pulling the baggi!
    const oxCoat = Math.random() < 0.5 ? mats.cowWhite : mats.cowBrown;
    const ox = new THREE.Group();
    ox.position.set(0, 0, 2.15);

    const oxLegGeo = new THREE.CylinderGeometry(0.075, 0.06, 0.72, 8);
    const oxLegs = [];
    [[-0.25, 0.40], [0.25, 0.40], [-0.25, -0.40], [0.25, -0.40]].forEach(([lx, lz]) => {
      const pivot = new THREE.Group();
      pivot.position.set(lx, 0.72, lz);
      const leg = new THREE.Mesh(oxLegGeo, oxCoat);
      leg.position.y = -0.36;
      pivot.add(leg);
      ox.add(pivot);
      oxLegs.push(pivot);
    });
    g.userData.oxLegs = oxLegs;

    const oxBody = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.60, 1.28), oxCoat);
    oxBody.position.set(0, 0.90, 0);
    const oxHump = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), oxCoat);
    oxHump.position.set(0, 1.24, 0.25);
    const oxHead = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.42), oxCoat);
    oxHead.position.set(0, 1.06, 0.78);
    oxHead.rotation.x = 0.2;
    const oxMuzzle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.18), mats.muzzle);
    oxMuzzle.position.set(0, 0.94, 0.98);
    const hGeo = new THREE.ConeGeometry(0.048, 0.32, 8);
    const hL = new THREE.Mesh(hGeo, mats.horn);
    hL.position.set(-0.20, 1.32, 0.76);
    hL.rotation.z = 0.5;
    const hR = new THREE.Mesh(hGeo, mats.horn);
    hR.position.set(0.20, 1.32, 0.76);
    hR.rotation.z = -0.5;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.035, 8, 14), mats.redAccent);
    collar.position.set(0, 0.96, 0.58);
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), mats.gold);
    bell.position.set(0, 0.73, 0.65);
    const oxTail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.56, 6), mats.horn);
    oxTail.position.set(0, 0.80, -0.68);
    oxTail.rotation.x = -0.25;
    ox.add(oxBody, oxHump, oxHead, oxMuzzle, hL, hR, collar, bell, oxTail);
    g.userData.tail = oxTail;

    g.add(ox);
    return enableShadows(g);
  }

  function createPuddleMesh() {
    initMaterials();
    const g = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.98, 0.04, 18), mats.puddleMud);
    rim.position.y = 0.02;
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 0.05, 18), mats.puddleWater);
    water.position.y = 0.03;
    water.receiveShadow = true;
    g.add(rim, water);
    return g;
  }

  function createStonesMesh() {
    initMaterials();
    const g = new THREE.Group();
    const brickGeo = new THREE.BoxGeometry(0.40, 0.21, 0.27);
    [[-0.28, 0.11, 0.05, 0.1], [0.16, 0.11, -0.04, -0.15], [0.42, 0.11, 0.1, 0.2], [-0.06, 0.31, 0.02, -0.08], [0.22, 0.30, 0.05, 0.12]].forEach(([x, y, z, ry], idx) => {
      const m = new THREE.Mesh(brickGeo, idx % 3 === 0 ? mats.stone : mats.brick);
      m.position.set(x, y, z);
      m.rotation.y = ry;
      g.add(m);
    });
    return enableShadows(g);
  }

  function createChickenMesh() {
    initMaterials();
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 10), mats.cowWhite);
    body.position.y = 0.23;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 8), mats.cowWhite);
    head.position.set(0, 0.42, 0.13);
    const comb = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.09, 0.11), mats.redAccent);
    comb.position.set(0, 0.53, 0.13);
    g.add(body, head, comb);
    return enableShadows(g);
  }

  function createMangoMesh() {
    initMaterials();
    const g = new THREE.Group();
    const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), mats.mango);
    fruit.scale.set(0.85, 1.18, 0.85);
    g.add(fruit);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.035, 0.075), mats.foliage2);
    leaf.position.set(0.1, 0.23, 0);
    leaf.rotation.z = 0.45;
    g.add(leaf);
    return g;
  }

  // ==================== DETAILED VILLAGE HOUSES & ENVIRONMENT ====================

  function createVillageHouseMesh(side) {
    initMaterials();
    const g = new THREE.Group();
    const style = Math.random();
    const wallMat = style < 0.38 ? mats.wallOchre : style < 0.72 ? mats.wallCream : mats.wallBlue;

    // Main house structure
    const w = 4.0;
    const h = 2.85;
    const d = 4.6;
    const walls = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    walls.position.y = h / 2;
    g.add(walls);

    // Front veranda platform (aangan) facing the lane
    const porch = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.28, d * 0.92), mats.mudWall2 || mats.woodMid);
    porch.position.set(-side * (w / 2 + 0.55), 0.14, 0);
    g.add(porch);

    // Two wooden veranda pillars + overhang beam
    [-d * 0.35, d * 0.35].forEach((pz) => {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 2.3, 8), mats.woodDark);
      pillar.position.set(-side * (w / 2 + 0.95), 1.38, pz);
      g.add(pillar);
    });

    if (style < 0.75) {
      // Sloped terracotta tile roof (Khaprail)
      const roof = new THREE.Mesh(new THREE.ConeGeometry(3.85, 2.05, 4), mats.roofTile);
      roof.position.set(-side * 0.22, h + 1.0, 0);
      roof.rotation.y = Math.PI / 4;
      g.add(roof);
    } else {
      // Flat pucca rural house roof with parapet border & clay water pot
      const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(w + 1.1, 0.24, d + 0.3), mats.wallCream);
      roofSlab.position.set(-side * 0.45, h + 0.12, 0);
      g.add(roofSlab);
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 0.55, d + 0.1), wallMat);
      parapet.position.set(-side * 0.45, h + 0.42, 0);
      g.add(parapet);
    }

    // Wooden door & blue shuttered window facing road
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 0.95), mats.woodDark);
    door.position.set(-side * (w / 2 + 0.04), 0.95, 0.4);
    g.add(door);

    const win = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.75), mats.windowBlue);
    win.position.set(-side * (w / 2 + 0.04), 1.52, -1.15);
    g.add(win);

    // Little clay pot (matka) on the veranda
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mats.clayPot);
    pot.position.set(-side * (w / 2 + 0.55), 0.46, -1.2);
    g.add(pot);

    // Optional villager on the veranda — paces & waves as you roll past!
    if (Math.random() < 0.35) {
      const bystander = createVillagerMesh(Math.random() < 0.5);
      bystander.position.set(-side * (w / 2 + 0.55), 0.28, 0.8);
      bystander.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      g.add(bystander);
      g.userData.bystander = bystander;
    }

    return enableShadows(g);
  }

  function createBanyanTreeMesh(side) {
    initMaterials();
    const g = new THREE.Group();

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.58, 3.8, 10), mats.bark);
    trunk.position.y = 1.9;
    g.add(trunk);

    // Hanging aerial roots
    for (let i = 0; i < 3; i++) {
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 2.6, 6), mats.bark);
      root.position.set(-side * (0.6 + i * 0.45), 2.1, (i - 1) * 0.65);
      g.add(root);
    }

    const lean = -side * 1.1;
    const canopy = new THREE.Group();
    const puffs = [
      [lean * 0.45, 4.6, 0, 2.15, mats.foliage1],
      [lean - 0.65, 4.1, 0.85, 1.65, mats.foliage2],
      [lean + 0.55, 4.2, -0.85, 1.6, mats.foliage1],
      [lean * 0.6, 5.2, 0.3, 1.45, mats.foliage3],
    ];
    puffs.forEach(([x, y, z, r, mat]) => {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), mat);
      m.position.set(x, y, z);
      canopy.add(m);
    });
    g.add(canopy);
    g.userData.swayGroup = canopy;

    return enableShadows(g);
  }

  function createPalmTreeMesh(side) {
    initMaterials();
    const g = new THREE.Group();
    const lean = -side * 0.72;

    for (let i = 0; i < 5; i++) {
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16 - i * 0.012, 0.21 - i * 0.012, 1.28, 8),
        mats.woodMid
      );
      seg.position.set(lean * (i * 0.22), 0.62 + i * 1.14, 0);
      seg.rotation.z = -lean * 0.08;
      g.add(seg);
    }

    const crown = new THREE.Group();
    crown.position.set(lean, 6.0, 0);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.36, 2.6, 4), mats.palmFrond);
      frond.scale.set(1, 1, 0.18);
      frond.position.set(Math.cos(a) * 1.15, -0.22, Math.sin(a) * 1.15);
      frond.rotation.z = -Math.cos(a) * 1.18;
      frond.rotation.x = Math.sin(a) * 1.18;
      crown.add(frond);
    }
    g.add(crown);
    g.userData.swayGroup = crown;
    return enableShadows(g);
  }

  function createFenceAndPoleMesh(side) {
    initMaterials();
    const g = new THREE.Group();
    // Rustic wooden village fence along shoulder
    for (let z = -2.2; z <= 2.2; z += 1.45) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.05, 6), mats.woodDark);
      post.position.set(0, 0.52, z);
      g.add(post);
    }
    [0.42, 0.82].forEach((ry) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 4.6), mats.woodMid);
      rail.position.set(0, ry, 0);
      g.add(rail);
    });
    // Occasional village electric pole
    if (Math.random() < 0.45) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 6.4, 8), mats.metal);
      pole.position.set(side * 0.4, 3.2, 0);
      const cross = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.08), mats.metal);
      cross.position.set(side * 0.4, 6.1, 0);
      g.add(pole, cross);
    }
    return enableShadows(g);
  }

  function createHaystackMesh() {
    initMaterials();
    const g = new THREE.Group();
    const mound = new THREE.Mesh(new THREE.ConeGeometry(1.4, 2.2, 12), mats.hay);
    mound.position.y = 1.1;
    g.add(mound);
    return enableShadows(g);
  }

  function createMarigoldArchMesh(roadHalfWidth) {
    initMaterials();
    const g = new THREE.Group();
    const postX = roadHalfWidth + 0.55;
    const postGeo = new THREE.CylinderGeometry(0.10, 0.12, 4.6, 8);
    const pL = new THREE.Mesh(postGeo, mats.woodDark);
    pL.position.set(-postX, 2.3, 0);
    const pR = new THREE.Mesh(postGeo, mats.woodDark);
    pR.position.set(postX, 2.3, 0);
    g.add(pL, pR);

    const count = 19;
    const beadGeo = new THREE.SphereGeometry(0.16, 8, 8);
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const x = -postX + t * postX * 2;
      const sag = Math.sin(t * Math.PI) * 0.72;
      const bead = new THREE.Mesh(beadGeo, i % 2 === 0 ? mats.marigold1 : mats.marigold2);
      bead.position.set(x, 4.45 - sag, 0);
      g.add(bead);
    }
    return enableShadows(g);
  }

  function createBookBillboardMesh(side) {
    initMaterials();
    const g = new THREE.Group();

    // Two sturdy wooden hoarding posts
    const postGeo = new THREE.CylinderGeometry(0.08, 0.10, 3.8, 8);
    const pL = new THREE.Mesh(postGeo, mats.woodDark);
    pL.position.set(-1.05, 1.9, 0);
    const pR = new THREE.Mesh(postGeo, mats.woodDark);
    pR.position.set(1.05, 1.9, 0);
    g.add(pL, pR);

    // Backing wooden frame
    const boardW = 2.45;
    const boardH = 3.55;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(boardW + 0.20, boardH + 0.20, 0.14), mats.woodMid);
    frame.position.set(0, 2.95, 0);
    g.add(frame);

    // Bright gold accent border
    const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(boardW + 0.08, boardH + 0.08, 0.16), mats.gold);
    goldTrim.position.set(0, 2.95, 0);
    g.add(goldTrim);

    // Book cover poster on BOTH front (+Z) and back (-Z) faces
    const posterFront = new THREE.Mesh(new THREE.PlaneGeometry(boardW, boardH), mats.bookCover);
    posterFront.position.set(0, 2.95, 0.09);
    const posterBack = new THREE.Mesh(new THREE.PlaneGeometry(boardW, boardH), mats.bookCover);
    posterBack.position.set(0, 2.95, -0.09);
    posterBack.rotation.y = Math.PI;
    g.add(posterFront, posterBack);

    // Angle inward toward the road so the player sees the cover clearly!
    g.rotation.y = -side * 0.36;
    return enableShadows(g);
  }

  window.VillageModels = {
    initMaterials,
    createTyreMesh,
    createBoyMesh,
    createMomMesh,
    createVillagerMesh,
    createCowMesh,
    createDogMesh,
    createCartMesh,
    createPuddleMesh,
    createStonesMesh,
    createChickenMesh,
    createMangoMesh,
    createVillageHouseMesh,
    createBanyanTreeMesh,
    createPalmTreeMesh,
    createFenceAndPoleMesh,
    createHaystackMesh,
    createMarigoldArchMesh,
    createBookBillboardMesh,
  };
})();
