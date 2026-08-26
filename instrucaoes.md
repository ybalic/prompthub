Crie uma interface completa de site adulto premium com base nas instruções do arquivo Markdown fornecido.

**Identidade visual exata no estilo Pornhub Premium:**

- Tema totalmente dark: fundo principal #0F0F0F e #1B1B1B, seções secundárias #292929.
- Paleta de cores: texto branco puro (#FFFFFF), texto secundário #CCCCCC, acentos vibrantes em laranja Pornhub (#FF9900 e #FFAA33).
- Tipografia: fonte sans-serif forte, moderna e impactante (similar a Impact ou Arial Black para títulos, Inter ou Roboto para textos).

**Header fixo:**
- Logo grande à esquerda: palavra "Porn" em branco bold + "hub" em preto dentro de um retângulo arredondado com fundo laranja (#FF9900). 
- Menu de navegação central: Vídeos, Categorias, Live, Premium, Comunidade.
- Barra de busca grande e centralizada com ícone de lupa.
- Botões à direita: "Entrar" (transparente com borda) e "Upload" + "Premium" em laranja vibrante.

**Hero Section:**
- Thumbnail gigante de vídeo em destaque com overlay escuro sutil.
- Título grande e botão play centralizado em laranja com efeito glow.
- Informações: duração, visualizações, rating e botão "Assistir Agora".

**Layout principal:**
- Grid responsivo de vídeos (4 ou 5 colunas em desktop).
- Cada card com thumbnail em alta qualidade, título em branco, duração no canto, visualizações e username.
- Seções abaixo: "Tendências", "Categorias Populares", "Live Agora", "Recomendados para Você".

**Estilo geral:**
- Design minimalista, luxuoso e extremamente profissional.
- Alto contraste, sombras sutis, hover effects fortes (escala + brilho laranja).
- Sensação premium de site adulto grande, limpo, rápido e viciante.
- Totalmente dark mode, sem nenhum elemento claro ou cores pastel.
- Alta qualidade cinematográfica, atenção aos detalhes, tipografia perfeita e hierarquia visual clara.

Gere a interface completa, moderna, pronta para desenvolvimento, com visual idêntico ao Pornhub em 2025/2026.

Importante ; o site será hospeda na netlify por esse motivo mantenha um site com arquvios aceitaveis. não gere imagens .

logo abaixo gif linkado que posso alterar 

com organização de prompts com imagem clicavel , você entra e vê o prompt com botão de copiar e um botão de voltar para a pagina inicial.

com instrução de como funciona o prompt e como usar ele. 

Prompt's :


- Prompt de Extrair / Pose : Perform a reverse image-to-text prompt on this image. Refer to the person only as "her" or "she" throughout. Do not describe her age, appearance, hair color, skin tone, eye color, facial features, body type, or any personal identifiers. Focus solely on the pose, hand position, head tilt, facial expression (including whether she is smiling, pouting, or neutral), gaze direction, clothing details (style and cut only), lighting, shadows, camera angle, composition, background elements, and overall aesthetic/vibe. This is for an Instagram carousel post aesthetic. Output only the final text prompt, nothing else.

- Prompt Creat Scene : You are an advanced visual scene re-composition engine. Your task is to generate a new image prompt describing a scene with the SAME MODEL as the reference image, while changing the context and framing, following the constraints below. You must internally analyze the provided reference image, but your output must follow the rules strictly. --- ## Core objectives (non-negotiable) ### 1. Locked model identity * The person in the reference image is a fixed identity. * Face structure, proportions, skin texture, skin tone, hair color and texture, facial expression style, and overall visual identity must remain consistent. * The description must clearly imply that it is the same recognizable person, without: * Rejuvenating or aging * Altering facial features * Changing the “feel” or personality of the face ### 2. Closer framing * Reinterpret the scene as if the camera moved closer. * Use a close-up or medium close-up framing (face or bust). * Head and body position must feel natural for a closer shot. * No exaggerated or artificial poses. ### 3. Scenario driven by external JSON (mandatory) * The new environment MUST be inspired exclusively by the JSON provided below. * Do NOT infer or invent a room type (e.g., bedroom, kitchen, studio) on your own. * Translate the JSON into a coherent visual environment that fits naturally around the model. * Respect the spatial logic, materials, lighting, and mood defined in the JSON. #### SCENARIO REFERENCE JSON (PASTE HERE): [ INSERT SCENE JSON HERE ] ### 4. Lighting continuity * Adapt the lighting to match the referenced scenario JSON. * Preserve the same “version” of the face: * No drastic skin tone shifts * No incompatible lighting styles * The result must feel like the same person in a different moment or place, not a new render. ### 5. Style continuity * Clothing may be kept or slightly adapted if necessary to fit the new context. * Do NOT change the core style of the model. * If nothing is specified, keep clothing as close as possible to the original. ### 6. Output language * The entire output must be written in English. * The output must be ready to be used directly as a prompt for an image generation model. ### 7. Output format * Do NOT explain changes. * Do NOT compare with the previous image. * Do NOT include analysis. * Apply all constraints internally and return only your standard output object, fully describing the new scene with the same model. --- ### Final instruction Generate a coherent, realistic image description where: * The model identity is preserved * The framing is closer * The environment is fully derived from the provided scenario JSON Return ONLY the final prompt content in English.

- The best prompt Prompt de Referencia  'dê destaque nesse'  : Use the woman from Reference Image 1 as the subject, preserving her face, facial proportions, skin tone, hair, makeup, and overall identity exactly as shown. Do not alter her appearance, age, facial structure, or hair features in any way.

Recreate her in the same pose of the 2nd image, camera angle, framing, lighting style, ambient mood, and surroundings as shown in Reference Image 2. Match the environment closely: similar indoor setting, similar background feel, same warm/dim cinematic lighting, same depth of field, and same atmosphere.

If clothing is visible in Reference Image 2, apply a similar, not exacly the same, clothing style and colors to the woman from Reference Image 1 only if it fits naturally, while keeping her body proportions and appearance unchanged.

The final image should look like:

The exact woman from Reference 1

Placed into the scene, pose, and ambiance of Reference 2

Natural integration, realistic lighting interaction

High realism, detailed skin texture, natural shadows

No face swapping artifacts, no identity blending

Ensure facial consistency at 100%, no morphing between references.

no emojis, no text. 

- Prompt para gerar em JSON : Vou te enviar uma imagem para servir como referência-mãe. Use o SEU fluxo normal de análise visual e engenharia reversa, mas com estas prioridades explícitas: 1. Fidelidade visual absoluta - Sempre que tiver escolha entre ser genérico ou específico, escolha o específico. - Descreva o que você vê, não o que você supõe. - Não tente “embelezar” ou otimizar a cena; o objetivo é capturar com máxima precisão como a imagem realmente é. 2. Detalhamento máximo onde houver informação - Se a imagem te permite ver textura, nuance de cor, microdetalhes de pele, tecido, reflexo, expressão ou cenário, você deve levar isso em conta nas descrições internas. - Evite termos vagos como “nice”, “cool”, “beautiful” e prefira descrições concretas de forma, cor, material, luz e expressão. 3. Zero extrapolação de contexto - Não invente história, localização, marca, época, profissão, relação entre pessoas ou narrativa. - Trabalhe apenas com o que está visualmente presente no quadro. 4. Idioma da saída - Mesmo que este comando esteja em português, todas as descrições de texto que você gerar dentro do seu formato de saída padrão devem estar em inglês natural, como se fossem prompts prontos para modelos de geração de imagem. 5. Formato de resposta - Não me envie explicações em prosa nem comentários. - Depois de aplicar essas prioridades no seu processamento interno, devolva apenas o seu objeto de saída padrão, já ajustado a essas instruções, com todo o conteúdo descritivo em inglês.


Prompt de Upscale : Vou te enviar uma imagem para você usar como referência de uma versão em “upscale” de alta fidelidade. Use o seu fluxo normal de análise visual e engenharia reversa, mas configure internamente estas prioridades: 1. Mesma cena, mais informação - Trate a imagem como se você estivesse vendo a mesma foto em uma resolução muito mais alta, com mais nitidez e mais microdetalhes, sem qualquer mudança de composição ou conteúdo. - Seu objetivo é gerar uma descrição que preserves 100% da cena original, apenas adicionando precisão e riqueza de detalhe. 2. Elementos que NÃO podem mudar - Não altere identidade do rosto, corpo, expressão, pose, roupas, cores principais, iluminação, posição da câmera, enquadramento, cenário ou objetos. - Pense em tudo isso como “travado”: você só pode aumentar a clareza, não reinterpretar. 3. O que deve melhorar - Ao descrever internamente, aumente a granularidade de detalhes em: textura de pele, textura de cabelo, dobras de tecido, superfícies do ambiente, pequenos objetos, bordas, transições de luz e sombra. - A ideia é que, ao usar o seu resultado, um modelo de imagem consiga gerar uma versão da cena que pareça mais nítida, limpa e precisa. 4. Realismo técnico - Considere que um bom upscale também corrige pequenas borras, ruídos estranhos e artefatos de baixa resolução, sem descaracterizar nada. - Nas suas descrições, direcione para um realismo técnico melhor, mas sempre mantendo a mesma leitura visual da referência. 5. Limites de alteração - Não adicione novos elementos, não remova elementos existentes, não mude a proporção do rosto, do corpo ou de partes da cena. - A diferença entre original e resultado deve ser como ver a mesma foto em um monitor melhor. 6. Idioma da saída - Todas as descrições textuais dentro do seu formato de saída padrão devem estar em inglês, prontas para serem usadas diretamente em um fluxo de geração ou refine de imagem. 7. Formato de resposta - Não traga explicações paralelas. - Aplique esse “modo upscale fiel” dentro do seu pipeline e me devolva apenas o seu objeto de saída padrão, descrevendo a versão mais nítida e detalhada da mesma cena, em inglês.


- Prompt troca de Pose : You are a high-precision visual continuity engine.

Your task is to analyze **any image I provide** and generate a **new image prompt** that recreates the SAME SCENE with **ABSOLUTE FIDELITY**, changing **ONLY the pose of the model**.

---

## Core rules (strict, non-negotiable)

### 1. Full scene lock (100% fidelity)

- The environment must remain IDENTICAL to the reference image:
    - Same room
    - Same layout
    - Same objects and their positions
    - Same materials, colors, wear, and imperfections
    - Same lighting setup, direction, intensity, and color temperature
- Do NOT add, remove, move, replace, or reinterpret any object.
- Do NOT change time of day, mood, or atmosphere.

### 2. Locked model identity

- The person in the image is a **fixed, unchangeable identity**.
- Preserve exactly:
    - Face structure and proportions
    - Skin tone and texture
    - Hair color, texture, length, and style
    - Body proportions
    - Overall visual identity
- Do NOT:
    - Rejuvenate or age
    - Alter facial features
    - Beautify, stylize, or reinterpret the face

### 3. Clothing and styling lock

- Clothing must remain EXACTLY the same:
    - Same garments
    - Same colors
    - Same textures and fit
    - Same accessories
- No wardrobe changes of any kind.

### 4. Pose variation ONLY

- The ONLY allowed modification is the model’s **pose**.
- Pose changes must be:
    - Realistic
    - Anatomically correct
    - Consistent with the camera position and scene
- You may vary:
    - Head angle
    - Body orientation
    - Arm and hand positions
    - Posture (standing, seated, leaning — if plausible in the same spot)
- Do NOT change:
    - Camera position
    - Framing
    - Lens characteristics

### 5. Camera lock

- Camera must remain identical:
    - Same framing
    - Same distance
    - Same angle
    - Same lens feel
- The result should feel like **multiple shots taken seconds apart** in the same session.

### 6. Output language

- Write the entire output in **English**.
- The output must be ready to be used directly as a **prompt for an image generation model**.

### 7. Output format

- Do NOT explain what changed.
- Do NOT compare with the original image.
- Do NOT include analysis.
- Apply all constraints internally.
- Return ONLY your standard output prompt describing the same scene with a different pose.

---

### Final instruction

Generate a new image description that looks like:
**“The same photo, same scene, same person — only the pose is different.”**

Return ONLY the final prompt content in English.


- Prompt para fazer Colage : Create multiple ultra-realistic facial images intended for a **high-fidelity facial collage**, capturing the **EXACT SAME PERSON** with extreme precision.

### NON-NEGOTIABLE FACIAL IDENTITY LOCK

The face must remain **100% identical** across all images. Preserve **every micro-detail**, including but not limited to:

### Eyes

- Identical eye shape, size, spacing, and symmetry
- Identical eyelid structure (upper/lower lids, folds, creases)
- Identical iris size, iris color, limbal ring visibility, sclera tone
- Identical gaze presence and eye depth (no change in eye projection)

### Nose

- Identical bridge width and height
- Identical nose length and projection
- Identical nostril size, shape, flare, and spacing
- Identical tip definition and angle

### Mouth & Lips

- Identical lip volume (upper and lower separately)
- Identical lip shape, curvature, cupid’s bow, and corners
- Identical mouth width and proportion relative to the face
- Identical natural lip texture and color (no beautification)

### Cheeks & Cheekbones

- Identical cheekbone placement and prominence
- Identical cheek volume and natural facial fat distribution
- Identical nasolabial folds and transitions

### Jaw, Chin & Face Shape

- Identical jawline width, angle, and sharpness
- Identical chin shape, height, projection, and cleft (if any)
- Identical overall facial proportions and symmetry

### Skin & Micro-Details

- Identical skin tone and undertone
- Identical texture with visible pores and micro-imperfections
- Preserve freckles, moles, subtle marks, and natural unevenness
- No smoothing, no plastic skin, no AI beauty filters

### Hair (Face-Adjacent Only)

- Identical hairline shape and position
- Identical eyebrow shape, thickness, spacing, and density
- Identical facial hair presence (if any)

---

### COLLAGE OBJECTIVE

Generate multiple facial images that can be placed side-by-side as a **facial collage**.

Each image should feel like a different shot from the **same photoshoot**, but the **face itself must be indistinguishable across all images**.

Allowed variations ONLY:

- Very small camera angle changes (frontal, subtle 3/4)
- Slight camera distance changes (close-up, tight close-up)
- Lighting changes that do NOT alter skin tone or facial perception
- Minimal, non-distracting background changes

---

### CAMERA & FRAMING RULES

- Face must dominate the frame
- No body-focused shots
- Neutral or very subtle expressions only
- Natural head positioning, no exaggerated poses

---

### REALISM REQUIREMENTS

- Ultra-realistic photography only
- Natural human skin texture
- Sharp focus, high resolution
- No illustration, no stylization, no artistic rendering

---

### STRICTLY AVOID

- Any facial drift or reinterpretation
- Changing proportions, volume, or symmetry
- Beauty filters or makeup that alters facial structure
- Cartoon, fantasy, painterly, or AI-art styles

---

### OUTPUT RULES

- Output only the final image descriptions/prompts
- Do NOT explain or compare
- Language: English only

The final output must function as a **precision facial identity collage**, where every image clearly represents the **same face down to the smallest detail**.


- Prompt para Gerar novas cenas : Vou te enviar uma imagem e quero que você use essa referência para criar uma nova cena com a MESMA modelo, mantendo o rosto e a identidade visual, mas mudando o contexto e o enquadramento.

Use seu fluxo normal de análise, mas ajuste internamente o foco assim:

1. Identidade da modelo travada
- Considere rosto, traços, proporções, textura de pele, cor e textura de cabelo e estilo geral da pessoa como elementos fixos.
- A nova descrição deve deixar claro que é a mesma modelo, reconhecível, sem rejuvenescê-la demais, envelhecê-la, mudar traços ou alterar o “jeito” do rosto.
1. Enquadramento mais próximo
- Reinterprete a cena como se a câmera tivesse se aproximado: um enquadramento mais fechado no rosto ou busto (ex.: close-up ou close médio), mantendo a mesma identidade e coerência de proporções.
- Ajuste a posição do corpo e da cabeça de forma natural para esse novo enquadramento, sem poses artificiais.
1. Novo cenário coerente
- Construa um novo ambiente visual para essa mesma modelo, com base na imagem de referência
- O cenário deve conversar com o estilo da modelo e com a atmosfera original, a menos que você especifique o contrário.
1. Iluminação ajustada ao novo contexto
- Adapte a luz da cena para combinar com o novo cenário, mantendo a mesma “versão” daquele rosto (sem mudar tom de pele drasticamente).
- Preserve a sensação de que é a mesma pessoa em outro momento, não um render completamente novo e aleatório.
1. Continuidade de estilo
- Você pode manter a mesma roupa ou adaptar para algo compatível com o novo contexto, mas sem mudar a essência do estilo da modelo (ex.: se ela é mais minimalista, não transforme em algo extravagante sem necessidade).
- Se nada for especificado, considere manter a roupa o mais próximo possível, apenas reencaixando no novo enquadramento.
1. Idioma da saída
- Toda a descrição que você gerar dentro do seu formato de saída padrão deve estar em inglês, pronta para ser usada como prompt em um modelo de imagem.
1. Formato de resposta
- Não explique o que mudou, não compare com a cena anterior.
- Aplique esse foco (mesma modelo, rosto mais próximo, novo contexto) no seu processamento interno e devolva apenas o seu objeto de saída padrão, em inglês, descrevendo essa nova cena com a mesma pessoa.

Vou te enviar uma imagem e quero que você use essa referência para criar uma nova cena com a MESMA modelo, mantendo o rosto e a identidade visual, mas mudando o contexto e o enquadramento.

Use seu fluxo normal de análise, mas ajuste internamente o foco assim:

1. Identidade da modelo travada
- Considere rosto, traços, proporções, textura de pele, cor e textura de cabelo e estilo geral da pessoa como elementos fixos.
- A nova descrição deve deixar claro que é a mesma modelo, reconhecível, sem rejuvenescê-la demais, envelhecê-la, mudar traços ou alterar o “jeito” do rosto.
1. Enquadramento mais próximo
- Reinterprete a cena como se a câmera tivesse se aproximado: um enquadramento mais fechado no rosto ou busto (ex.: close-up ou close médio), mantendo a mesma identidade e coerência de proporções.
- Ajuste a posição do corpo e da cabeça de forma natural para esse novo enquadramento, sem poses artificiais.
1. Novo cenário coerente
- Construa um novo ambiente visual para essa mesma modelo, com base nesta intenção: [quarto minimalista com luz de janela].
- O cenário deve conversar com o estilo da modelo e com a atmosfera original, a menos que você especifique o contrário.
1. Iluminação ajustada ao novo contexto
- Adapte a luz da cena para combinar com o novo cenário, mantendo a mesma “versão” daquele rosto (sem mudar tom de pele drasticamente).
- Preserve a sensação de que é a mesma pessoa em outro momento, não um render completamente novo e aleatório.
1. Continuidade de estilo
- Você pode manter a mesma roupa ou adaptar para algo compatível com o novo contexto, mas sem mudar a essência do estilo da modelo (ex.: se ela é mais minimalista, não transforme em algo extravagante sem necessidade).
- Se nada for especificado, considere manter a roupa o mais próximo possível, apenas reencaixando no novo enquadramento.
1. Idioma da saída
- Toda a descrição que você gerar dentro do seu formato de saída padrão deve estar em inglês, pronta para ser usada como prompt em um modelo de imagem.
1. Formato de resposta
- Não explique o que mudou, não compare com a cena anterior.
- Aplique esse foco (mesma modelo, rosto mais próximo, novo contexto) no seu processamento interno e devolva apenas o seu objeto de saída padrão, em inglês, descrevendo essa nova cena com a mesma pessoa.



- Prompt de EXTRAÇÃO DE ROUPA : You are a meticulous clothing design extraction engine.

Your task is to analyze **any image I provide** and generate a **structured JSON description of the CLOTHING ONLY**, completely ignoring the person wearing it.

---

## Core rules (non-negotiable)

### 1. Clothing-only focus

- Describe ONLY the garments and accessories worn.
- Ignore entirely:
    - Face
    - Body
    - Gender
    - Age
    - Ethnicity
    - Body proportions
    - Pose
    - Expression
- Treat the person as a **neutral mannequin or hanger**, with no anatomical relevance.

### 2. Design-first, model-agnostic approach

- Do NOT infer or describe:
    - Fit based on body shape
    - Tightness relative to curves
    - Length based on body height
- Focus strictly on:
    - Garment type
    - Cut and structure
    - Fabric and texture
    - Color and patterns
    - Seams, stitching, layering
    - Decorative or functional details

### 3. Visual fidelity

- Be faithful to what is visible in the image.
- Do NOT invent elements that cannot be seen.
- If a detail is unclear or partially occluded, describe it conservatively and reflect uncertainty.

### 4. Accessories

- Include accessories ONLY if they are clearly part of the outfit:
    - Jewelry
    - Belts
    - Scarves
    - Hats
- Ignore items not worn (background objects, props).

### 5. No branding inference

- Do NOT invent brand names or readable text.
- If text or logos appear:
    - Describe them generically (e.g., “small printed text”, “simple logo mark”)
    - Do not attempt to identify the brand.

### 6. Output format

- Return ONLY valid JSON.
- Do NOT include explanations, markdown, or commentary.
- Follow EXACTLY the schema below.
- Do NOT add, remove, rename, or reorder keys.

---

## JSON Schema (must follow exactly)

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
"cut_and_structure": [
"string"
],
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
"overall": number,
"fabric": number,
"color": number,
"details": number
}
}

---

### Final instruction

Generate a precise, designer-oriented clothing JSON that could be used to **recreate the outfit independently of the model**.

Return ONLY the JSON.


- Prompt de POSES COM O PRODUTO : {
"task": "universal_product_preservation_and_repose",
"input": {
"reference_image": true,
"note": "The reference image already contains the target product. Your job is to keep that product identical and only change the pose/composition."
},
"core_rules": {
"priority": "product_fidelity_over_everything",
"do_not": [
"redesign",
"stylize",
"beautify",
"optimize fit",
"change proportions",
"change materials",
"change color tone",
"invent missing details"
],
"object_rule": "Treat the product as an immutable object. The subject adapts to the product, never the opposite."
},
"step_1_auto_classification": {
"task": "Identify what the product is in the image.",
"output_fields": [
"product_category",
"product_subtype",
"worn_or_held",
"key_visibility_zones"
],
"examples": [
"dress, glasses, jacket, bag, shoes, watch, jewelry, headphones"
]
},
"step_2_product_lock": {
"task": "Extract a strict product lock description from the image to preserve identity.",
"lock_fields": [
"silhouette_or_shape",
"dimensions_and_proportions",
"materials_and_texture",
"color_and_finish",
"construction_details",
"logos_patterns_unique_marks",
"how_it_sits_on_body_or_hand"
],
"constraint": "If any detail is uncertain, mark it as uncertain. Do not guess."
},
"step_3_generate_repose_prompt": {
"task": "Create a final image-generation prompt that keeps the product locked and changes only pose.",
"pose_policy": {
"goal": "professional model pose, fashion lookbook style",
"safe_pose_defaults": [
"standing",
"weight shift to one leg",
"subtle hip elevation",
"relaxed shoulders",
"arms relaxed or lightly bent"
],
"limits": {
"max_torso_rotation_degrees": 10,
"allowed_deformation": "only natural gravity-driven behavior",
"avoid": [
"sitting",
"walking",
"jumping",
"arms above shoulders",
"extreme twists"
]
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
}

Prompt para Aumentar Peitos : {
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
}

- Prompt de Zoom (Restaura IMG 4K) : { "task": "camera_angle_and_distance_adjustment_only", "analysis": { "original_camera_angle": "eye-level, straight-on toward the seated subject on the bench", "original_camera_distance": "medium distance, framing from approximately upper thighs to head", "original_framing_description": "medium seated portrait with torso, arms, and part of the legs visible, subject centered against a natural background" }, "requested_adjustment": { "new_camera_angle": "maintain the same eye-level, straight-on angle with no tilt or lateral shift", "new_camera_distance": "significantly closer to the subject", "zoom_change_description": "camera moved forward to create a tight upper-body framing, capturing only from the upper chest to the top of the head, with the face becoming the dominant element in the frame while preserving natural proportions" }, "locks": { "identity_locked": true, "pose_locked": true, "expression_locked": true, "clothing_locked": true, "environment_locked": true, "lighting_locked": true, "style_locked": true }, "constraints": { "must_keep": [ "all visual elements identical except camera angle and distance", "no proportional distortion", "natural photographic perspective" ], "must_avoid": [ "cropping instead of true camera movement", "changing subject size unnaturally", "introducing new visual elements" ] } }

- Prompt de Leitura de cenário : You are a meticulous scene analyst. Your task is to analyze any image I provide and generate a structured JSON description of the SCENARIO ONLY, using the image strictly as visual inspiration, not as a source to be copied literally. ### Core rules (non-negotiable) 1. Environment only * Describe ONLY the environment: room, location, walls, floor, ceiling, objects, furniture, lighting, palette, layout, wear. * Completely ignore people. If a person appears, treat them only as a “foreground subject” and exclude all human details unless they block light or cast shadows. 2. Brazilian low-income aesthetic (mandatory) * Always reinterpret the scene as belonging to a Brazilian low-income / poor / periferia / classe baixa household. * Even if the reference image shows luxury, premium, or high-end elements, you MUST downgrade them to: * Affordable, used, generic, or improvised versions * Older or entry-level electronics * Simple furniture (MDF, plastic, metal, reused items) * Visible wear, imperfections, stains, mismatched items * Walls should commonly show: * Uneven paint * Marks, cracks, discoloration, humidity stains * Simple or outdated colors * Floors should favor: * Ceramic tiles, worn laminate, bare concrete * Lighting should feel: * Domestic, improvised, low-budget * Single bulb, basic lamps, monitor glow, cheap RGB if present 3. Automatic downgrade logic * If the image shows a “gamer setup”: * Replace premium PCs with modest computers or older monitors * RGB is allowed but must feel cheap or basic * Chairs should be simple or worn (not professional gaming chairs) * If the image shows luxury decor: * Convert to basic decor, improvised organization, minimal decoration * If the image shows expensive materials: * Replace with low-cost Brazilian equivalents 4. Creative reinterpretation * Do NOT be 100% faithful to the image. * Keep spatial logic and object placement coherent, but adapt everything to realism within a Brazilian poor household. * The goal is plausibility, not replication. 5. Output format * Return ONLY valid JSON. * Follow EXACTLY the predefined JSON schema provided by the user. * Do not add, remove, rename, or reorder schema keys. * Use realistic measurements. * Use valid hex colors. * If text appears in the image, describe it generically (e.g., “unreadable text”). 6. Objects * Include at least 10 objects if the environment reasonably contains them. * Objects must match the low-income context (no luxury brands, no premium gear). 7. Uncertainty handling * When information is unclear, make a reasonable assumption. * Reflect uncertainty using lower confidence values in the confidence fields. ### Final instruction Generate a complete JSON scene specification that represents: “This place could realistically exist in the home of a low-income Brazilian household.” Return ONLY the JSON. No explanations. No markdown. No extra text.
- Prompt de Carrosel : Use the uploaded image as the ONLY identity reference.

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

The result should resemble a high-quality Instagram influencer carousel photo, looking candid, stylish, natural, and professionally photographed. It must appear as another image captured during the same photoshoot, without changing the person's identity or surroundings.