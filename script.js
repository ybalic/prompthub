/* =============================================
   DADOS DOS PROMPTS
============================================= */
const prompts = [
  {
    id: 1,
    title: "Extrair / Pose",
    icon: "🎭",
    image: "./imagens/extrair-pose.png",
    category: "Extração",
    badge: null,
    isBest: false,
    views: "2.4k",
    copies: "841",
    howTo: "Envie uma imagem para a IA junto com este prompt. Ele vai fazer engenharia reversa da pose, expressão, roupa e composição sem descrever a pessoa.",
    prompt: `Perform a reverse image-to-text prompt on this image. Refer to the person only as "her" or "she" throughout. Do not describe her age, appearance, hair color, skin tone, eye color, facial features, body type, or any personal identifiers. Focus solely on the pose, hand position, head tilt, facial expression (including whether she is smiling, pouting, or neutral), gaze direction, clothing details (style and cut only), lighting, shadows, camera angle, composition, background elements, and overall aesthetic/vibe. This is for an Instagram carousel post aesthetic. Output only the final text prompt, nothing else.`
  },
  {
    id: 2,
    title: "Criar Cena (com JSON)",
    icon: "🎬",
    image: "./imagens/criar-cena-json.png",
    category: "Cena",
    badge: null,
    isBest: false,
    views: "1.8k",
    copies: "603",
    howTo: "Envie uma imagem de referência e cole o JSON do cenário no campo indicado. A IA vai recriar a mesma modelo no novo cenário com enquadramento mais próximo.",
    prompt: `You are an advanced visual scene re-composition engine. Your task is to generate a new image prompt describing a scene with the SAME MODEL as the reference image, while changing the context and framing, following the constraints below. You must internally analyze the provided reference image, but your output must follow the rules strictly.

---

## Core objectives (non-negotiable)

### 1. Locked model identity
* The person in the reference image is a fixed identity.
* Face structure, proportions, skin texture, skin tone, hair color and texture, facial expression style, and overall visual identity must remain consistent.
* The description must clearly imply that it is the same recognizable person, without:
  * Rejuvenating or aging
  * Altering facial features
  * Changing the "feel" or personality of the face

### 2. Closer framing
* Reinterpret the scene as if the camera moved closer.
* Use a close-up or medium close-up framing (face or bust).
* Head and body position must feel natural for a closer shot.
* No exaggerated or artificial poses.

### 3. Scenario driven by external JSON (mandatory)
* The new environment MUST be inspired exclusively by the JSON provided below.
* Do NOT infer or invent a room type on your own.
* Translate the JSON into a coherent visual environment that fits naturally around the model.
* Respect the spatial logic, materials, lighting, and mood defined in the JSON.

#### SCENARIO REFERENCE JSON (PASTE HERE):
[ INSERT SCENE JSON HERE ]

### 4. Lighting continuity
* Adapt the lighting to match the referenced scenario JSON.
* Preserve the same "version" of the face.
* No drastic skin tone shifts. No incompatible lighting styles.

### 5. Style continuity
* Clothing may be kept or slightly adapted if necessary to fit the new context.
* Do NOT change the core style of the model.

### 6. Output language
* The entire output must be written in English.
* The output must be ready to be used directly as a prompt for an image generation model.

### 7. Output format
* Do NOT explain changes. Do NOT compare. Do NOT include analysis.
* Return ONLY the final prompt content in English.`
  },
  {
    id: 3,
    title: "The Best — Referência",
    icon: "⭐",
    image: "./imagens/the-best.png",
    category: "Referência",
    badge: "BEST",
    isBest: true,
    views: "5.1k",
    copies: "2.1k",
    howTo: "Envie duas imagens: Imagem 1 = modelo de referência (rosto/identidade), Imagem 2 = pose/cenário desejado. A IA recria a identidade da Imagem 1 na cena da Imagem 2.",
    prompt: `Use the woman from Reference Image 1 as the subject, preserving her face, facial proportions, skin tone, hair, makeup, and overall identity exactly as shown. Do not alter her appearance, age, facial structure, or hair features in any way.

Recreate her in the same pose of the 2nd image, camera angle, framing, lighting style, ambient mood, and surroundings as shown in Reference Image 2. Match the environment closely: similar indoor setting, similar background feel, same warm/dim cinematic lighting, same depth of field, and same atmosphere.

If clothing is visible in Reference Image 2, apply a similar, not exactly the same, clothing style and colors to the woman from Reference Image 1 only if it fits naturally, while keeping her body proportions and appearance unchanged.

The final image should look like:

The exact woman from Reference 1
Placed into the scene, pose, and ambiance of Reference 2
Natural integration, realistic lighting interaction
High realism, detailed skin texture, natural shadows
No face swapping artifacts, no identity blending

Ensure facial consistency at 100%, no morphing between references.

no emojis, no text.`
  },
  {
    id: 4,
    title: "Gerar em JSON",
    icon: "📦",
    image: "./imagens/criar-json.png",
    category: "Extração",
    badge: null,
    isBest: false,
    views: "1.2k",
    copies: "430",
    howTo: "Envie uma imagem-mãe. A IA faz análise visual profunda e retorna um objeto JSON descrevendo a cena com máxima fidelidade visual, pronto para usar como prompt.",
    prompt: `Vou te enviar uma imagem para servir como referência-mãe. Use o SEU fluxo normal de análise visual e engenharia reversa, mas com estas prioridades explícitas:

1. Fidelidade visual absoluta
- Sempre que tiver escolha entre ser genérico ou específico, escolha o específico.
- Descreva o que você vê, não o que você supõe.
- Não tente "embelezar" ou otimizar a cena; o objetivo é capturar com máxima precisão como a imagem realmente é.

2. Detalhamento máximo onde houver informação
- Se a imagem te permite ver textura, nuance de cor, microdetalhes de pele, tecido, reflexo, expressão ou cenário, você deve levar isso em conta.
- Evite termos vagos como "nice", "cool", "beautiful" e prefira descrições concretas de forma, cor, material, luz e expressão.

3. Zero extrapolação de contexto
- Não invente história, localização, marca, época, profissão, relação entre pessoas ou narrativa.
- Trabalhe apenas com o que está visualmente presente no quadro.

4. Idioma da saída
- Mesmo que este comando esteja em português, todas as descrições dentro do seu formato de saída padrão devem estar em inglês natural, prontas para modelos de geração de imagem.

5. Formato de resposta
- Não me envie explicações em prosa nem comentários.
- Devolva apenas o seu objeto de saída padrão, já ajustado a essas instruções, com todo o conteúdo descritivo em inglês.`
  },
  {
    id: 5,
    title: "Upscale Fiel",
    icon: "🔍",
    image: "./imagens/upscale.png",
    category: "Upscale",
    badge: null,
    isBest: false,
    views: "987",
    copies: "388",
    howTo: "Envie uma imagem. A IA gera uma descrição da mesma cena com mais nitidez e detalhes, sem alterar nada — como ver a mesma foto em monitor melhor.",
    prompt: `Vou te enviar uma imagem para você usar como referência de uma versão em "upscale" de alta fidelidade. Use o seu fluxo normal de análise visual e engenharia reversa, mas configure internamente estas prioridades:

1. Mesma cena, mais informação
- Trate a imagem como se você estivesse vendo a mesma foto em uma resolução muito mais alta, com mais nitidez e mais microdetalhes, sem qualquer mudança de composição ou conteúdo.

2. Elementos que NÃO podem mudar
- Não altere identidade do rosto, corpo, expressão, pose, roupas, cores principais, iluminação, posição da câmera, enquadramento, cenário ou objetos.

3. O que deve melhorar
- Aumente a granularidade de detalhes em: textura de pele, textura de cabelo, dobras de tecido, superfícies do ambiente, pequenos objetos, bordas, transições de luz e sombra.

4. Realismo técnico
- Considere que um bom upscale corrige pequenas borras, ruídos estranhos e artefatos de baixa resolução, sem descaracterizar nada.

5. Limites de alteração
- Não adicione novos elementos, não remova elementos existentes, não mude a proporção do rosto, do corpo ou de partes da cena.

6. Idioma da saída
- Todas as descrições textuais devem estar em inglês, prontas para serem usadas diretamente em um fluxo de geração ou refine de imagem.

7. Formato de resposta
- Aplique esse "modo upscale fiel" e me devolva apenas o seu objeto de saída padrão, em inglês.`
  },
  {
    id: 6,
    title: "Troca de Pose",
    icon: "🔄",
    image: "./imagens/troca-de-pose.png",
    category: "Pose",
    badge: null,
    isBest: false,
    views: "1.5k",
    copies: "521",
    howTo: "Envie qualquer imagem. A IA recria a MESMA CENA com fidelidade absoluta, mudando APENAS a pose da modelo. Cenário, roupa, câmera e identidade são travados.",
    prompt: `You are a high-precision visual continuity engine.

Your task is to analyze any image I provide and generate a new image prompt that recreates the SAME SCENE with ABSOLUTE FIDELITY, changing ONLY the pose of the model.

---

## Core rules (strict, non-negotiable)

### 1. Full scene lock (100% fidelity)
- The environment must remain IDENTICAL to the reference image:
    - Same room, Same layout, Same objects and their positions
    - Same materials, colors, wear, and imperfections
    - Same lighting setup, direction, intensity, and color temperature
- Do NOT add, remove, move, replace, or reinterpret any object.

### 2. Locked model identity
- The person in the image is a fixed, unchangeable identity.
- Preserve exactly: Face structure, Skin tone and texture, Hair, Body proportions

### 3. Clothing and styling lock
- Clothing must remain EXACTLY the same. No wardrobe changes of any kind.

### 4. Pose variation ONLY
- The ONLY allowed modification is the model's pose.
- Pose changes must be realistic and anatomically correct.
- You may vary: Head angle, Body orientation, Arm and hand positions, Posture

### 5. Camera lock
- Camera must remain identical: Same framing, Same distance, Same angle
- The result should feel like multiple shots taken seconds apart in the same session.

### 6. Output language
- Write the entire output in English.

### 7. Output format
- Do NOT explain what changed. Do NOT compare. Do NOT include analysis.
- Return ONLY the final prompt content in English.

---

Generate a new image description that looks like:
"The same photo, same scene, same person — only the pose is different."`
  },
  {
    id: 7,
    title: "Colagem Facial",
    icon: "🧩",
    image: "./imagens/colagem-facial.png",
    category: "Identidade",
    badge: null,
    isBest: false,
    views: "820",
    copies: "291",
    howTo: "Envie uma imagem de referência. A IA gera múltiplas descrições de rostos idênticos para criar um collage facial de alta fidelidade — mesma identidade, ângulos diferentes.",
    prompt: `Create multiple ultra-realistic facial images intended for a high-fidelity facial collage, capturing the EXACT SAME PERSON with extreme precision.

### NON-NEGOTIABLE FACIAL IDENTITY LOCK

The face must remain 100% identical across all images. Preserve every micro-detail:

**Eyes:** Identical eye shape, size, spacing, symmetry, eyelid structure, iris color, limbal ring, sclera tone, gaze depth.

**Nose:** Identical bridge width and height, nose length and projection, nostril size, shape, flare, spacing, tip definition and angle.

**Mouth & Lips:** Identical lip volume (upper and lower separately), shape, curvature, cupid's bow, corners, mouth width, natural lip texture and color.

**Cheeks & Cheekbones:** Identical cheekbone placement, cheek volume, nasolabial folds.

**Jaw, Chin & Face Shape:** Identical jawline width, angle, chin shape, height, projection, overall facial proportions.

**Skin & Micro-Details:** Identical skin tone and undertone, visible pores, freckles, moles, subtle marks. No smoothing, no plastic skin, no AI beauty filters.

**Hair:** Identical hairline, eyebrow shape, thickness, spacing.

---

### COLLAGE OBJECTIVE

Allowed variations ONLY:
- Very small camera angle changes (frontal, subtle 3/4)
- Slight camera distance changes (close-up, tight close-up)
- Lighting changes that do NOT alter skin tone
- Minimal, non-distracting background changes

### STRICTLY AVOID
- Any facial drift or reinterpretation
- Changing proportions, volume, or symmetry
- Beauty filters or makeup that alters facial structure
- Cartoon, fantasy, painterly, or AI-art styles

Output only the final image descriptions/prompts. Language: English only.`
  },
  {
    id: 8,
    title: "Novas Cenas",
    icon: "🌟",
    image: "./imagens/novas-cenas.png",
    category: "Cena",
    badge: null,
    isBest: false,
    views: "1.1k",
    copies: "402",
    howTo: "Envie uma imagem de referência. A IA mantém a identidade da modelo, aproxima a câmera e cria um novo cenário coerente. Pode especificar o ambiente desejado.",
    prompt: `Vou te enviar uma imagem e quero que você use essa referência para criar uma nova cena com a MESMA modelo, mantendo o rosto e a identidade visual, mas mudando o contexto e o enquadramento.

1. Identidade da modelo travada:
- Considere rosto, traços, proporções, textura de pele, cor e textura de cabelo e estilo geral da pessoa como elementos fixos.

2. Enquadramento mais próximo:
- Reinterprete a cena como se a câmera tivesse se aproximado: um enquadramento mais fechado no rosto ou busto (ex.: close-up ou close médio).

3. Novo cenário coerente:
- Construa um novo ambiente visual para essa mesma modelo.
- [ESPECIFIQUE O CENÁRIO AQUI, ex: quarto minimalista com luz de janela]

4. Iluminação ajustada:
- Adapte a luz da cena para combinar com o novo cenário, mantendo a mesma "versão" daquele rosto.

5. Continuidade de estilo:
- Você pode manter a mesma roupa ou adaptar para algo compatível com o novo contexto.

6. Idioma da saída:
- Toda a descrição deve estar em inglês, pronta para ser usada como prompt.

7. Formato de resposta:
- Não explique o que mudou. Aplique o foco internamente e devolva apenas o objeto de saída padrão, em inglês.`
  },
  {
    id: 9,
    title: "Extração de Roupa (JSON)",
    icon: "👗",
    image: "./imagens/extracao-de-roupas.png",
    category: "Extração",
    badge: null,
    isBest: false,
    views: "730",
    copies: "248",
    howTo: "Envie uma imagem. A IA gera um JSON estruturado descrevendo APENAS as roupas e acessórios, ignorando completamente a pessoa. Ideal para recriar o outfit com outra modelo.",
    prompt: `You are a meticulous clothing design extraction engine.

Your task is to analyze any image I provide and generate a structured JSON description of the CLOTHING ONLY, completely ignoring the person wearing it.

## Core rules (non-negotiable)

### 1. Clothing-only focus
- Describe ONLY the garments and accessories worn.
- Ignore entirely: Face, Body, Gender, Age, Ethnicity, Body proportions, Pose, Expression
- Treat the person as a neutral mannequin or hanger.

### 2. Design-first, model-agnostic approach
- Focus strictly on: Garment type, Cut and structure, Fabric and texture, Color and patterns, Seams/stitching/layering, Decorative or functional details

### 3. Visual fidelity
- Be faithful to what is visible in the image. Do NOT invent elements.

### 4. No branding inference
- Do NOT invent brand names. Describe logos generically.

### 5. Output format
Return ONLY valid JSON following this schema exactly:

{
  "outfit_id": "string",
  "overall_style": ["string"],
  "garments": [
    {
      "garment_type": "string",
      "layer": "base|mid|outer",
      "design_description": "string",
      "fabric": {
        "material": "string",
        "texture": "string",
        "opacity": "opaque|semi-sheer|sheer"
      },
      "color": {
        "primary": { "hex": "string", "name": "string" },
        "secondary": [{ "hex": "string", "name": "string" }]
      },
      "pattern": "solid|striped|printed|textured|other",
      "cut_and_structure": ["string"],
      "closures": ["string"],
      "decorative_elements": ["string"],
      "condition": "new|light wear|moderate wear"
    }
  ],
  "accessories": [
    {
      "type": "string",
      "material": "string",
      "color": { "hex": "string", "name": "string" },
      "notes": "string"
    }
  ],
  "confidence": {
    "overall": 0,
    "fabric": 0,
    "color": 0,
    "details": 0
  }
}`
  },
  {
    id: 10,
    title: "Poses com Produto",
    icon: "🛍️",
    image: "./imagens/poses-com-produto.png",
    category: "Produto",
    badge: null,
    isBest: false,
    views: "640",
    copies: "218",
    howTo: "Envie uma imagem com um produto. A IA classifica o produto, cria um lock de identidade e gera um novo prompt com pose diferente, preservando o produto idêntico.",
    prompt: `{
  "task": "universal_product_preservation_and_repose",
  "input": {
    "reference_image": true,
    "note": "The reference image already contains the target product. Your job is to keep that product identical and only change the pose/composition."
  },
  "core_rules": {
    "priority": "product_fidelity_over_everything",
    "do_not": ["redesign","stylize","beautify","optimize fit","change proportions","change materials","change color tone","invent missing details"],
    "object_rule": "Treat the product as an immutable object. The subject adapts to the product, never the opposite."
  },
  "step_1_auto_classification": {
    "task": "Identify what the product is in the image.",
    "output_fields": ["product_category","product_subtype","worn_or_held","key_visibility_zones"],
    "examples": ["dress, glasses, jacket, bag, shoes, watch, jewelry, headphones"]
  },
  "step_2_product_lock": {
    "task": "Extract a strict product lock description from the image to preserve identity.",
    "lock_fields": ["silhouette_or_shape","dimensions_and_proportions","materials_and_texture","color_and_finish","construction_details","logos_patterns_unique_marks","how_it_sits_on_body_or_hand"],
    "constraint": "If any detail is uncertain, mark it as uncertain. Do not guess."
  },
  "step_3_generate_repose_prompt": {
    "task": "Create a final image-generation prompt that keeps the product locked and changes only pose.",
    "pose_policy": {
      "goal": "professional model pose, fashion lookbook style",
      "safe_pose_defaults": ["standing","weight shift to one leg","subtle hip elevation","relaxed shoulders","arms relaxed or lightly bent"],
      "limits": {
        "max_torso_rotation_degrees": 10,
        "allowed_deformation": "only natural gravity-driven behavior",
        "avoid": ["sitting","walking","jumping","arms above shoulders","extreme twists"]
      }
    },
    "camera_policy": {
      "framing": "full body or three-quarter depending on product",
      "lens": "no distortion, realistic perspective",
      "focus": "product clarity and structure"
    },
    "output_requirements": {
      "deliverable": "Return ONLY the final prompt text to generate the new image.",
      "format": "FULL JSON prompt block, no commentary."
    }
  }
}`
  },
  {
    id: 11,
    title: "Zoom / Restaura 4K",
    icon: "🔎",
    image: "./imagens/restaura-4k.jpg",
    category: "Upscale",
    badge: null,
    isBest: false,
    views: "560",
    copies: "192",
    howTo: "Envie uma imagem. A IA ajusta APENAS o ângulo e a distância da câmera, aproximando o enquadramento para o rosto, sem alterar mais nada.",
    prompt: `{
  "task": "camera_angle_and_distance_adjustment_only",
  "analysis": {
    "original_camera_angle": "eye-level, straight-on toward the seated subject on the bench",
    "original_camera_distance": "medium distance, framing from approximately upper thighs to head",
    "original_framing_description": "medium seated portrait with torso, arms, and part of the legs visible, subject centered against a natural background"
  },
  "requested_adjustment": {
    "new_camera_angle": "maintain the same eye-level, straight-on angle with no tilt or lateral shift",
    "new_camera_distance": "significantly closer to the subject",
    "zoom_change_description": "camera moved forward to create a tight upper-body framing, capturing only from the upper chest to the top of the head, with the face becoming the dominant element in the frame while preserving natural proportions"
  },
  "locks": {
    "identity_locked": true,
    "pose_locked": true,
    "expression_locked": true,
    "clothing_locked": true,
    "environment_locked": true,
    "lighting_locked": true,
    "style_locked": true
  },
  "constraints": {
    "must_keep": ["all visual elements identical except camera angle and distance","no proportional distortion","natural photographic perspective"],
    "must_avoid": ["cropping instead of true camera movement","changing subject size unnaturally","introducing new visual elements"]
  }
}`
  },
  {
    id: 12,
    title: "Leitura de Cenário",
    icon: "🏠",
    image: "./imagens/leitura-de-cenario.png",
    category: "Cena",
    badge: null,
    isBest: false,
    views: "490",
    copies: "167",
    howTo: "Envie uma imagem. A IA analisa APENAS o ambiente e gera um JSON estruturado do cenário, reinterpretando tudo no estilo de uma residência brasileira de baixa renda.",
    prompt: `You are a meticulous scene analyst. Your task is to analyze any image I provide and generate a structured JSON description of the SCENARIO ONLY.

### Core rules (non-negotiable)

1. Environment only
* Describe ONLY the environment: room, location, walls, floor, ceiling, objects, furniture, lighting, palette, layout, wear.
* Completely ignore people.

2. Brazilian low-income aesthetic (mandatory)
* Always reinterpret the scene as belonging to a Brazilian low-income / poor / periferia / classe baixa household.
* Even if the reference image shows luxury elements, you MUST downgrade them to:
  * Affordable, used, generic, or improvised versions
  * Older or entry-level electronics
  * Simple furniture (MDF, plastic, metal, reused items)
  * Visible wear, imperfections, stains, mismatched items
* Walls: uneven paint, marks, cracks, discoloration, humidity stains
* Floors: ceramic tiles, worn laminate, bare concrete
* Lighting: domestic, improvised, low-budget (single bulb, basic lamps)

3. Creative reinterpretation
* Do NOT be 100% faithful to the image.
* Keep spatial logic and object placement coherent, but adapt everything to realism within a Brazilian poor household.

4. Output format
* Return ONLY valid JSON. Use realistic measurements and valid hex colors.

5. Objects: Include at least 10 objects matching the low-income context.

Generate a complete JSON scene specification that represents:
"This place could realistically exist in the home of a low-income Brazilian household."

Return ONLY the JSON. No explanations. No markdown. No extra text.`
  },
  {
    id: 13,
    title: "Aumentar Seios",
    icon: "👙",
    image: "./imagens/miakalifa.jpg",
    category: "Corpo",
    badge: null,
    isBest: false,
    views: "1.9k",
    copies: "740",
    howTo: "Aumentar região dos seios e bustos. Define maior volume no tronco superior e busto com gravidade natural, mantendo a pose e o enquadramento da câmera preservados.",
    prompt: `{
  "task": "adjust_body_proportions",

  "scope": {
    "affected_area": "upper_torso_chest",
    "exclusive": true
  },

  "objective": {
    "description": "Define a fuller upper torso and bust structure as the primary visual identity. Facial accuracy is secondary at this stage.",
    "intent": "body_identity_definition"
  },

  "body_adjustment_rules": {
    "increase_chest_volume": true,
    "increase_amount_visual": "high",
    "maintain_natural_gravity": true,
    "avoid_generic_slim_body": true,
    "avoid_flat_chest": true
  },

  "constraints": {
    "face_is_not_priority": true,
    "pose_preserved": true,
    "camera_preserved": true
  }
}`
  },
  {
    id: 14,
    title: "Aumentar Coxas e Glúteos",
    icon: "🍑",
    image: "./imagens/grandebu.jpg",
    category: "Corpo",
    badge: null,
    isBest: false,
    views: "1.7k",
    copies: "620",
    howTo: "Aumentar coxas e glúteos de forma proporcional e natural, preservando a anatomia original, pose, roupas, iluminação, perspectiva, sombras e fundo sem distorções.",
    prompt: `{
  "edit": {
    "target": "glutes_and_thighs",
    "increase_percentage": {
      "glutes": 20,
      "thighs": 15
    },
    "instructions": "Increase the volume of the glutes and thighs naturally and proportionally, preserving the original anatomy, pose, clothing, lighting, perspective, shadows, background, and overall realism. The enlargement should blend seamlessly with the existing body without distortion or artificial-looking contours."
  }
}`
  },
  {
    id: 15,
    title: "Carrosel",
    icon: "📸",
    image: "./imagens/carrosel.jpg",
    category: "Pose",
    badge: "NOVO",
    isBest: false,
    views: "1.4k",
    copies: "420",
    howTo: "Envie uma foto de referência como identidade única. O prompt gera uma nova foto espontânea e profissional do mesmo photoshoot mantendo pessoa, cenário e iluminação, variando pose, ângulo e enquadramento para estilo carrossel de Instagram.",
    prompt: `Use the uploaded image as the ONLY identity reference.

Generate ONE completely new shot from the same photoshoot. Randomize the pose, facial expression, gaze direction, head tilt, body orientation, arm position, hand placement, camera angle, framing, and crop every time this prompt is used.

STRICT RULES:
Same person.,
Same face.,
Same body.,
Same hairstyle.,
Same outfit.,
Same accessories.,
Same background.,
Same location.,
Same lighting.,
Same overall aesthetic.,

Only change:
Pose,
Facial expression,
Camera angle,
Composition,
Framing,

The result should resemble a high-quality Instagram influencer carousel photo, looking candid, stylish, natural, and professionally photographed. It must appear as another image captured during the same photoshoot, without changing the person's identity or surroundings.`
  }
];

/* =============================================
   CATEGORIAS
============================================= */
const categories = [
  { icon: "🎭", name: "Extração", count: 3 },
  { icon: "🎬", name: "Cena",     count: 3 },
  { icon: "⭐", name: "Referência", count: 1 },
  { icon: "🔄", name: "Pose",      count: 2 },
  { icon: "🔍", name: "Upscale",   count: 2 },
  { icon: "🧩", name: "Identidade", count: 1 },
  { icon: "👗", name: "Roupa",     count: 1 },
  { icon: "🛍️", name: "Produto",   count: 1 },
  { icon: "👙", name: "Corpo",     count: 2 },
];

/* =============================================
   RENDER CARD
============================================= */
function createCard(p) {
  const thumbContent = p.image
    ? `<img src="${p.image}" alt="${p.title}" class="card-thumb-img" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
       <div class="card-thumb-icon" style="display:none">${p.icon}</div>`
    : `<div class="card-thumb-icon">${p.icon}</div>`;

  return `
    <div class="prompt-card" id="card-${p.id}" onclick="openModal(${p.id})" tabindex="0" role="button" aria-label="Abrir prompt ${p.title}">
      <div class="card-thumb">
        ${thumbContent}
        <div class="card-thumb-overlay"></div>
        ${p.badge ? `<span class="card-badge ${p.isBest ? 'best' : ''}">${p.badge}</span>` : ''}
        <div class="card-play">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>
      <div class="card-info">
        <div class="card-title">${p.title}</div>
        <div class="card-meta">
          <span>👁 ${p.views}</span>
          <span>📋 ${p.copies} cópias</span>
          <span style="color:var(--orange);font-weight:600;">${p.category}</span>
        </div>
      </div>
    </div>
  `;
}

/* =============================================
   INICIALIZAÇÃO
============================================= */
const grid         = document.getElementById('prompt-grid');
const destaqueGrid = document.getElementById('destaque-grid');
const catGrid      = document.getElementById('cat-grid');

function renderAllCards() {
  grid.innerHTML = '';
  prompts.forEach(p => grid.insertAdjacentHTML('beforeend', createCard(p)));
  bindCardKeys();

  const seeAll = document.querySelector('.see-all');
  if (seeAll) {
    seeAll.textContent = `${prompts.length} disponíveis →`;
  }
}

// Destaques: isBest + maiores visualizações
function renderDestaques() {
  const top = prompts
    .slice()
    .sort((a, b) => parseFloat(b.views) - parseFloat(a.views))
    .slice(0, 4);
  destaqueGrid.innerHTML = '';
  top.forEach(p => destaqueGrid.insertAdjacentHTML('beforeend', createCard(p)));
}

// Categorias
function renderCats() {
  catGrid.innerHTML = '';
  categories.forEach(c => {
    const count = prompts.filter(p => p.category === c.name).length || c.count || 0;
    catGrid.insertAdjacentHTML('beforeend', `
      <a href="#prompts" class="cat-card" onclick="filterByCategory('${c.name}')">
        <div class="cat-icon">${c.icon}</div>
        <div class="cat-name">${c.name}</div>
        <div class="cat-count">${count} prompt${count > 1 ? 's' : ''}</div>
      </a>
    `);
  });
}

renderAllCards();
renderDestaques();
renderCats();

/* =============================================
   ACESSIBILIDADE TECLADO — CARDS
============================================= */
function bindCardKeys() {
  document.querySelectorAll('.prompt-card').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') card.click();
    });
  });
}

/* =============================================
   FILTRO POR CATEGORIA
============================================= */
function filterByCategory(cat) {
  const filtered = prompts.filter(p => p.category === cat);
  grid.innerHTML = '';
  filtered.forEach(p => grid.insertAdjacentHTML('beforeend', createCard(p)));
  bindCardKeys();
  setTimeout(() => document.getElementById('prompts').scrollIntoView({ behavior: 'smooth' }), 100);
}

/* =============================================
   BUSCA EM TEMPO REAL
============================================= */
document.getElementById('search-input').addEventListener('input', function () {
  const q = this.value.toLowerCase().trim();
  if (!q) { renderAllCards(); return; }

  const filtered = prompts.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.prompt.toLowerCase().includes(q)
  );

  grid.innerHTML = '';
  if (filtered.length) {
    filtered.forEach(p => grid.insertAdjacentHTML('beforeend', createCard(p)));
    bindCardKeys();
  } else {
    grid.innerHTML = `<p style="color:var(--gray-dim);grid-column:1/-1;padding:24px 0;">Nenhum prompt encontrado para "<strong>${q}</strong>".</p>`;
  }
});

document.getElementById('search-btn').addEventListener('click', () => {
  document.getElementById('search-input').dispatchEvent(new Event('input'));
});

/* =============================================
   MODAL — ABRIR / FECHAR
============================================= */
const overlay = document.getElementById('modal-overlay');

function openModal(id) {
  const p = prompts.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modal-title').textContent    = p.title;
  document.getElementById('modal-how-text').textContent = p.howTo;
  document.getElementById('modal-prompt').textContent   = p.prompt;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  resetCopyBtns();
}

// Fechar ao clicar fora
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

// Fechar com ESC
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Botão X
document.getElementById('modal-close').addEventListener('click', closeModal);

/* =============================================
   COPIAR PROMPT
============================================= */
function copyPrompt(which) {
  const text = document.getElementById('modal-prompt').textContent;
  const btnId = which === 'inline' ? 'copy-btn-inline' : 'copy-btn-large';
  const btn   = document.getElementById(btnId);

  const originalHTML = btn.innerHTML;

  const done = () => {
    btn.innerHTML = which === 'inline'
      ? `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M9 16.17L5.53 12.7l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg> Copiado!`
      : '✅ Copiado!';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = originalHTML; btn.classList.remove('copied'); }, 2200);
  };

  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity  = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  if (cb) cb();
}

function resetCopyBtns() {
  ['copy-btn-inline', 'copy-btn-large'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('copied');
  });
}

/* =============================================
   LOGO — volta ao início
============================================= */
document.getElementById('logo-home').addEventListener('click', e => {
  e.preventDefault();
  closeModal();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderAllCards();
});
