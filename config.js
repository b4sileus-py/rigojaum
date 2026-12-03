// PROTOTYPE - NOT FOR PRODUCTION
// Question: O pulo flutuante contra os descasos da calçada dá vontade de tentar de novo até chegar à AeC?
// Date: 2026-12-02
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  music_volume: { value: 0.55, min: 0, max: 1, step: 0.05 }, // music relative to effects

  // ---- Mundo ----
  px_per_meter: { value: 8, min: 4, max: 16, step: 1 },          // pixels de tela por metro

  // ---- Etapas: onde cada uma termina, em metros (tarde, entardecer, noite, noite fechada = chegada) ----
  stage1_end_m: { value: 450, min: 200, max: 1500, step: 10 },   // ~24 s
  stage2_end_m: { value: 1000, min: 400, max: 3000, step: 10 },  // ~50 s
  stage3_end_m: { value: 2260, min: 800, max: 5000, step: 10 },  // ~1 min 35 s
  finish_m: { value: 3000, min: 1000, max: 7000, step: 10 },     // ~2 min: a sede da AeC
  sky_blend_m: { value: 160, min: 20, max: 600, step: 10 },      // metros para o céu mudar de uma etapa à outra

  // ---- Velocidade (px/s), sobe aos poucos dentro de cada etapa ----
  speed_start: { value: 140, min: 60, max: 300, step: 5 },
  speed_stage2: { value: 172, min: 60, max: 340, step: 5 },
  speed_stage3: { value: 202, min: 60, max: 380, step: 5 },
  speed_stage4: { value: 236, min: 60, max: 420, step: 5 },
  speed_end: { value: 262, min: 60, max: 460, step: 5 },

  // ---- Cavalinho (pulo variável e flutuante) ----
  jump_velocity: { value: 182, min: 80, max: 320, step: 2 },     // px/s para cima no toque
  gravity_rise: { value: 640, min: 200, max: 1600, step: 10 },   // px/s² subindo sem segurar (toque seco = pulo curto)
  gravity_hold: { value: 235, min: 60, max: 900, step: 5 },      // px/s² subindo enquanto segura (flutua)
  hold_max: { value: 0.32, min: 0.05, max: 0.6, step: 0.01 },    // s máximos de "segurar" que alongam o pulo
  gravity_fall: { value: 500, min: 150, max: 1600, step: 10 },   // px/s² caindo (menor = cai devagar)
  fast_fall: { value: 1300, min: 400, max: 3000, step: 50 },     // px/s² ao apertar ↓ no ar
  jump_buffer: { value: 0.13, min: 0, max: 0.3, step: 0.01 },    // s: aperto antes de pousar ainda vale
  wheelie_angle: { value: 0.38, min: 0, max: 0.8, step: 0.02 },  // rad que a cadeira empina no pulo
  grau_angle: { value: 0.42, min: 0.1, max: 0.9, step: 0.02 },    // rad que a cadeira empina ao dar grau (← no chão)
  duck_speed: { value: 14, min: 4, max: 40, step: 1 },           // quão rápido o tronco abaixa (1/s)

  // ---- Corpo (caixa de colisão, px) ----
  hit_height: { value: 27, min: 18, max: 34, step: 1 },          // altura normal
  hit_height_duck: { value: 18, min: 12, max: 26, step: 1 },     // altura abaixado
  hit_width: { value: 16, min: 8, max: 24, step: 1 },

  // ---- Obstáculos ----
  gap_min_s: { value: 0.95, min: 0.4, max: 3, step: 0.05 },      // tempo mínimo entre padrões (s, na velocidade atual)
  gap_max_s: { value: 1.9, min: 0.6, max: 4, step: 0.05 },
  gap_shrink: { value: 0.22, min: 0, max: 0.6, step: 0.02 },     // quanto as folgas encolhem até a noite fechada (fração)
  combo_gap_s: { value: 0.62, min: 0.3, max: 1.5, step: 0.02 },  // tempo entre obstáculos dentro de um combo
  moto_extra: { value: 95, min: 0, max: 250, step: 5 },          // px/s a mais da moto vindo na direção dele
  scooter_extra: { value: 70, min: 0, max: 250, step: 5 },       // px/s a mais do patinete desgovernado
  clear_before_finish_m: { value: 70, min: 10, max: 300, step: 5 }, // trecho livre antes da AeC

  // ---- Café Turbo e bônus ----
  cafe_time: { value: 5, min: 1, max: 12, step: 0.5 },           // s invencível
  cafe_speed_mult: { value: 1.15, min: 1, max: 1.6, step: 0.05 },
  cafe_every_m: { value: 340, min: 200, max: 2000, step: 20 },   // a cada quantos metros aparece outro café
  protocol_bonus: { value: 10, min: 0, max: 100, step: 1 },      // pontos por protocolo
  car_bonus: { value: 25, min: 0, max: 200, step: 1 },           // pontos por pular o carro
  protocol_chance: { value: 0.55, min: 0, max: 1, step: 0.05 },  // chance de um padrão vir com protocolos

  // ---- Modo deus (nome secreto): cadeira a jato ----
  jet_speed_mult: { value: 2.2, min: 1, max: 4, step: 0.1 },      // velocidade super turbo
  jet_climb: { value: 150, min: 40, max: 400, step: 5 },          // px/s subindo ou descendo
  jet_max_h: { value: 150, min: 40, max: 190, step: 5 },          // altura máxima do voo (px)
  jet_transform_time: { value: 0.45, min: 0.1, max: 2, step: 0.05 }, // s da transformação

  // ---- Cenário vivo ----
  npc_spacing: { value: 150, min: 60, max: 600, step: 10 },      // px entre pedestres
  npc_walk: { value: 16, min: 0, max: 60, step: 1 },             // px/s que os pedestres andam
  principle_first_m: { value: 120, min: 0, max: 1000, step: 10 }, // onde aparece o 1º princípio da AeC
  principle_every_m: { value: 280, min: 100, max: 1000, step: 10 }, // metros entre as placas dos princípios

  // ---- Ritmo da tela ----
  crash_pause: { value: 0.9, min: 0.2, max: 3, step: 0.1 },      // s entre a batida e a tela de Game Over
  finish_pause: { value: 2.6, min: 0.5, max: 6, step: 0.1 },     // s de festa antes da tela de vitória
};
