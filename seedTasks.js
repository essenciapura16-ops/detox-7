require('dotenv').config();
const { db, initDatabase } = require('./database');

// 30 tarefas diárias únicas em português
const tarefas = [
    {
        dia: 1,
        titulo: 'Dia 1: Despertar do Corpo',
        objetivo: 'Iniciar sua jornada com energia e hidratação',
        exercicio: '10 minutos de alongamento matinal: estique braços, pernas, pescoço e costas. Respire profundamente 5 vezes.',
        receita_nome: 'Água Detox de Limão e Gengibre',
        receita_tipo: 'detox',
        receita_ingredientes: '1 litro de água, 1 limão fatiado, 1 pedaço de gengibre (2cm), folhas de hortelã',
        receita_preparo: 'Misture todos os ingredientes em uma jarra. Deixe na geladeira por 2 horas. Beba ao longo do dia.',
        receita_beneficios: 'Acelera metabolismo, melhora digestão, elimina toxinas',
        tempo_estimado: 15
    },
    {
        dia: 2,
        titulo: 'Dia 2: Movimento Ativo',
        objetivo: 'Ativar a circulação e queimar calorias',
        exercicio: '15 minutos de caminhada rápida ou polichinelos (3 séries de 20 repetições com 1 minuto de descanso)',
        receita_nome: 'Salada Verde Completa',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Alface, rúcula, tomate, pepino, cenoura ralada, azeite, limão, sal',
        receita_preparo: 'Lave e corte os vegetais. Tempere com azeite, limão e sal. Sirva fresco.',
        receita_beneficios: 'Rica em fibras, baixa caloria, promove saciedade',
        tempo_estimado: 20
    },
    {
        dia: 3,
        titulo: 'Dia 3: Força Interior',
        objetivo: 'Fortalecer músculos e melhorar postura',
        exercicio: '3 séries de 10 agachamentos + 3 séries de 10 flexões (pode ser de joelhos)',
        receita_nome: 'Suco Verde Energético',
        receita_tipo: 'detox',
        receita_ingredientes: '1 maçã, 1 folha de couve, suco de 1 limão, 1 pedaço de gengibre, 200ml de água',
        receita_preparo: 'Bata todos os ingredientes no liquidificador. Coe se preferir. Beba imediatamente.',
        receita_beneficios: 'Desintoxica o fígado, aumenta energia, fortalece imunidade',
        tempo_estimado: 20
    },
    {
        dia: 4,
        titulo: 'Dia 4: Equilíbrio e Foco',
        objetivo: 'Melhorar equilíbrio e concentração',
        exercicio: '10 minutos de yoga básica: posição da árvore, cachorro olhando para baixo, prancha (30 segundos cada)',
        receita_nome: 'Omelete de Claras com Vegetais',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: '3 claras de ovo, tomate, cebola, espinafre, sal, pimenta',
        receita_preparo: 'Bata as claras, adicione os vegetais picados. Cozinhe em frigideira antiaderente até firmar.',
        receita_beneficios: 'Alto teor de proteína, baixa caloria, acelera metabolismo',
        tempo_estimado: 18
    },
    {
        dia: 5,
        titulo: 'Dia 5: Cardio Leve',
        objetivo: 'Aumentar resistência cardiovascular',
        exercicio: '20 minutos de dança livre ou pular corda (intervalos de 1 minuto com 30 segundos de descanso)',
        receita_nome: 'Chá Verde com Limão',
        receita_tipo: 'detox',
        receita_ingredientes: '1 sachê de chá verde, 200ml de água quente, meio limão',
        receita_preparo: 'Ferva a água, adicione o chá verde e deixe em infusão por 3 minutos. Adicione limão.',
        receita_beneficios: 'Antioxidante poderoso, queima gordura, acelera metabolismo',
        tempo_estimado: 25
    },
    {
        dia: 6,
        titulo: 'Dia 6: Respiração Consciente',
        objetivo: 'Reduzir estresse e melhorar oxigenação',
        exercicio: '15 minutos de respiração profunda: inspire por 4 segundos, segure por 4, expire por 6. Repita 20 vezes.',
        receita_nome: 'Frango Grelhado com Legumes',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: '1 filé de frango, brócolis, cenoura, abobrinha, alho, azeite',
        receita_preparo: 'Tempere o frango e grelhe. Cozinhe os legumes no vapor. Regue com azeite e alho.',
        receita_beneficios: 'Proteína magra, vitaminas, baixo carboidrato',
        tempo_estimado: 30
    },
    {
        dia: 7,
        titulo: 'Dia 7: Descanso Ativo',
        objetivo: 'Recuperar músculos e celebrar a primeira semana',
        exercicio: '20 minutos de caminhada leve ao ar livre + alongamento completo de 10 minutos',
        receita_nome: 'Smoothie Detox de Frutas Vermelhas',
        receita_tipo: 'detox',
        receita_ingredientes: '1 xícara de morangos, 1/2 xícara de mirtilos, 1 banana, 200ml de água de coco',
        receita_preparo: 'Bata todos os ingredientes no liquidificador até ficar cremoso. Sirva gelado.',
        receita_beneficios: 'Antioxidantes, elimina radicais livres, melhora pele',
        tempo_estimado: 25
    },
    {
        dia: 8,
        titulo: 'Dia 8: Força no Core',
        objetivo: 'Fortalecer abdômen e lombar',
        exercicio: '4 séries de prancha (30 segundos) + 3 séries de 15 abdominais + 3 séries de 10 elevações de perna',
        receita_nome: 'Sopa de Legumes Detox',
        receita_tipo: 'detox',
        receita_ingredientes: 'Abóbora, cenoura, cebola, alho, salsinha, sal, pimenta',
        receita_preparo: 'Cozinhe todos os vegetais em água. Bata no liquidificador. Tempere a gosto.',
        receita_beneficios: 'Baixa caloria, rica em fibras, hidratante',
        tempo_estimado: 25
    },
    {
        dia: 9,
        titulo: 'Dia 9: Mobilidade Total',
        objetivo: 'Melhorar flexibilidade e amplitude de movimento',
        exercicio: '20 minutos de alongamento dinâmico: círculos com braços, rotação de quadril, torções de tronco',
        receita_nome: 'Peixe Assado com Ervas',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: '1 filé de peixe branco, limão, alecrim, tomilho, azeite',
        receita_preparo: 'Tempere o peixe com ervas e limão. Asse em forno médio por 20 minutos.',
        receita_beneficios: 'Ômega 3, proteína magra, anti-inflamatório',
        tempo_estimado: 28
    },
    {
        dia: 10,
        titulo: 'Dia 10: Potência nas Pernas',
        objetivo: 'Tonificar pernas e glúteos',
        exercicio: '4 séries de 15 agachamentos + 3 séries de 12 afundos (cada perna) + 3 séries de 20 elevações de panturrilha',
        receita_nome: 'Água Saborizada de Pepino e Hortelã',
        receita_tipo: 'detox',
        receita_ingredientes: '1 litro de água, 1 pepino fatiado, folhas de hortelã, gelo',
        receita_preparo: 'Misture todos os ingredientes. Deixe na geladeira por 1 hora. Beba gelado.',
        receita_beneficios: 'Hidratante, diurético natural, refrescante',
        tempo_estimado: 22
    },
    {
        dia: 11,
        titulo: 'Dia 11: Ritmo Cardíaco',
        objetivo: 'Melhorar condicionamento físico',
        exercicio: '25 minutos de HIIT caseiro: 30 segundos de burpees + 30 segundos de descanso (repetir 10 vezes)',
        receita_nome: 'Salada de Quinoa com Vegetais',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Quinoa cozida, tomate, pepino, cebola roxa, salsinha, azeite, limão',
        receita_preparo: 'Cozinhe a quinoa. Misture com vegetais picados. Tempere com azeite e limão.',
        receita_beneficios: 'Proteína vegetal completa, fibras, saciedade prolongada',
        tempo_estimado: 30
    },
    {
        dia: 12,
        titulo: 'Dia 12: Mindfulness em Movimento',
        objetivo: 'Conectar mente e corpo',
        exercicio: '15 minutos de tai chi ou movimentos lentos e conscientes. Foque na respiração.',
        receita_nome: 'Chá de Hibisco com Canela',
        receita_tipo: 'detox',
        receita_ingredientes: '1 colher de hibisco seco, 1 pau de canela, 300ml de água',
        receita_preparo: 'Ferva a água com canela. Adicione hibisco e deixe em infusão por 5 minutos.',
        receita_beneficios: 'Termogênico, reduz inchaço, controla pressão',
        tempo_estimado: 20
    },
    {
        dia: 13,
        titulo: 'Dia 13: Força Superior',
        objetivo: 'Fortalecer braços, ombros e peito',
        exercicio: '3 séries de 12 flexões + 3 séries de 15 tríceps no banco + 3 séries de 10 elevações laterais (com garrafas)',
        receita_nome: 'Wrap de Alface com Atum',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Folhas de alface, atum em lata, tomate, cenoura ralada, mostarda',
        receita_preparo: 'Use folhas de alface como wrap. Recheie com atum e vegetais. Adicione mostarda.',
        receita_beneficios: 'Baixo carboidrato, alto teor proteico, prático',
        tempo_estimado: 15
    },
    {
        dia: 14,
        titulo: 'Dia 14: Celebração da Metade',
        objetivo: 'Comemorar 14 dias de dedicação',
        exercicio: '30 minutos de atividade que você ama: dança, caminhada, bicicleta ou natação',
        receita_nome: 'Smoothie Verde Cremoso',
        receita_tipo: 'detox',
        receita_ingredientes: 'Abacate, espinafre, banana, leite de coco, mel',
        receita_preparo: 'Bata todos os ingredientes até ficar cremoso. Adicione gelo se desejar.',
        receita_beneficios: 'Gorduras boas, vitaminas, energia sustentada',
        tempo_estimado: 25
    },
    {
        dia: 15,
        titulo: 'Dia 15: Resistência Muscular',
        objetivo: 'Aumentar resistência e definição',
        exercicio: 'Circuito: 20 agachamentos + 15 flexões + 30 segundos prancha + 20 polichinelos (4 rodadas)',
        receita_nome: 'Peito de Peru com Salada',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Peito de peru fatiado, alface, tomate, pepino, mostarda dijon',
        receita_preparo: 'Monte a salada com vegetais frescos. Adicione fatias de peru. Tempere com mostarda.',
        receita_beneficios: 'Proteína magra, baixa gordura, saciedade',
        tempo_estimado: 27
    },
    {
        dia: 16,
        titulo: 'Dia 16: Flexibilidade Profunda',
        objetivo: 'Aumentar amplitude de movimento',
        exercicio: '25 minutos de yoga para flexibilidade: posições de alongamento profundo, foco em quadril e pernas',
        receita_nome: 'Infusão Detox de Gengibre e Cúrcuma',
        receita_tipo: 'detox',
        receita_ingredientes: 'Gengibre fresco, cúrcuma em pó, limão, mel, água quente',
        receita_preparo: 'Ferva água com gengibre. Adicione cúrcuma, limão e mel. Beba morno.',
        receita_beneficios: 'Anti-inflamatório, digestivo, fortalece imunidade',
        tempo_estimado: 20
    },
    {
        dia: 17,
        titulo: 'Dia 17: Cardio Intenso',
        objetivo: 'Queimar calorias máximas',
        exercicio: '30 minutos de corrida intervalada: 2 minutos rápido + 1 minuto lento (repetir 10 vezes)',
        receita_nome: 'Omelete de Vegetais Coloridos',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: '2 ovos, pimentão vermelho, amarelo, cebola, cogumelos, sal',
        receita_preparo: 'Bata os ovos, adicione vegetais picados. Cozinhe em frigideira antiaderente.',
        receita_beneficios: 'Proteína completa, vitaminas variadas, baixa caloria',
        tempo_estimado: 18
    },
    {
        dia: 18,
        titulo: 'Dia 18: Estabilidade e Equilíbrio',
        objetivo: 'Melhorar propriocepção e coordenação',
        exercicio: '20 minutos de exercícios de equilíbrio: ficar em um pé só (1 min cada), agachamento unilateral',
        receita_nome: 'Suco Detox de Melancia e Hortelã',
        receita_tipo: 'detox',
        receita_ingredientes: '2 xícaras de melancia, folhas de hortelã, suco de meio limão',
        receita_preparo: 'Bata a melancia com hortelã e limão. Coe se preferir. Sirva gelado.',
        receita_beneficios: 'Hidratante, diurético, rico em licopeno',
        tempo_estimado: 15
    },
    {
        dia: 19,
        titulo: 'Dia 19: Força Funcional',
        objetivo: 'Trabalhar movimentos do dia a dia',
        exercicio: 'Treino funcional: 15 agachamentos com salto + 12 mountain climbers + 10 burpees (3 séries)',
        receita_nome: 'Salada de Grão de Bico',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Grão de bico cozido, tomate, pepino, cebola, salsinha, azeite, limão',
        receita_preparo: 'Misture todos os ingredientes. Tempere com azeite, limão e sal.',
        receita_beneficios: 'Proteína vegetal, fibras, controla glicemia',
        tempo_estimado: 25
    },
    {
        dia: 20,
        titulo: 'Dia 20: Recuperação Ativa',
        objetivo: 'Permitir recuperação muscular',
        exercicio: '30 minutos de caminhada moderada + 15 minutos de alongamento suave',
        receita_nome: 'Água de Coco com Chia',
        receita_tipo: 'detox',
        receita_ingredientes: '300ml de água de coco, 1 colher de sopa de chia, limão',
        receita_preparo: 'Misture chia na água de coco. Deixe descansar 10 minutos. Adicione limão.',
        receita_beneficios: 'Hidratação completa, ômega 3, fibras',
        tempo_estimado: 20
    },
    {
        dia: 21,
        titulo: 'Dia 21: Marco dos 21 Dias',
        objetivo: 'Celebrar a formação de novos hábitos',
        exercicio: 'Treino completo de corpo: combine seus exercícios favoritos dos últimos 20 dias (30 minutos)',
        receita_nome: 'Salmão com Aspargos',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Filé de salmão, aspargos, limão, alho, azeite',
        receita_preparo: 'Tempere o salmão e aspargos. Asse juntos em forno médio por 20 minutos.',
        receita_beneficios: 'Ômega 3, proteína de qualidade, antioxidantes',
        tempo_estimado: 28
    },
    {
        dia: 22,
        titulo: 'Dia 22: Mobilidade Articular',
        objetivo: 'Melhorar saúde das articulações',
        exercicio: '20 minutos de mobilidade: círculos de ombros, rotações de punho, tornozelo, quadril',
        receita_nome: 'Chá de Cavalinha com Limão',
        receita_tipo: 'detox',
        receita_ingredientes: '1 colher de cavalinha, 300ml de água, meio limão',
        receita_preparo: 'Ferva a água, adicione cavalinha. Deixe em infusão por 5 minutos. Adicione limão.',
        receita_beneficios: 'Diurético potente, elimina retenção, fortalece unhas',
        tempo_estimado: 18
    },
    {
        dia: 23,
        titulo: 'Dia 23: Explosão de Energia',
        objetivo: 'Treino de alta intensidade',
        exercicio: 'HIIT avançado: 40 segundos de esforço máximo + 20 segundos descanso (burpees, jump squats, mountain climbers) - 8 rodadas',
        receita_nome: 'Bowl de Iogurte com Frutas',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Iogurte natural desnatado, morangos, mirtilos, granola sem açúcar',
        receita_preparo: 'Coloque iogurte em uma tigela. Adicione frutas frescas e granola por cima.',
        receita_beneficios: 'Probióticos, antioxidantes, saciedade',
        tempo_estimado: 30
    },
    {
        dia: 24,
        titulo: 'Dia 24: Consciência Corporal',
        objetivo: 'Conectar-se profundamente com seu corpo',
        exercicio: '25 minutos de pilates: exercícios de core, respiração controlada, movimentos precisos',
        receita_nome: 'Smoothie Detox de Abacaxi',
        receita_tipo: 'detox',
        receita_ingredientes: '2 rodelas de abacaxi, 1 folha de couve, gengibre, 200ml de água de coco',
        receita_preparo: 'Bata todos os ingredientes até ficar homogêneo. Beba imediatamente.',
        receita_beneficios: 'Enzimas digestivas, anti-inflamatório, acelera metabolismo',
        tempo_estimado: 22
    },
    {
        dia: 25,
        titulo: 'Dia 25: Resistência Total',
        objetivo: 'Testar seus limites',
        exercicio: 'Desafio de resistência: 100 agachamentos + 50 flexões + 2 minutos de prancha (divida como preferir)',
        receita_nome: 'Carne Magra com Brócolis',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Carne magra (patinho), brócolis, alho, cebola, shoyu light',
        receita_preparo: 'Refogue a carne com alho e cebola. Adicione brócolis e shoyu. Cozinhe até ficar macio.',
        receita_beneficios: 'Proteína de alto valor, ferro, vitamina C',
        tempo_estimado: 26
    },
    {
        dia: 26,
        titulo: 'Dia 26: Alongamento Restaurador',
        objetivo: 'Relaxar e restaurar músculos',
        exercicio: '30 minutos de yin yoga: posturas mantidas por 3-5 minutos, foco em relaxamento profundo',
        receita_nome: 'Água Detox de Morango e Manjericão',
        receita_tipo: 'detox',
        receita_ingredientes: '1 litro de água, 5 morangos fatiados, folhas de manjericão',
        receita_preparo: 'Misture ingredientes em jarra. Deixe na geladeira por 2 horas. Beba ao longo do dia.',
        receita_beneficios: 'Antioxidante, refrescante, melhora digestão',
        tempo_estimado: 20
    },
    {
        dia: 27,
        titulo: 'Dia 27: Potência Máxima',
        objetivo: 'Demonstrar toda sua evolução',
        exercicio: 'Treino de potência: 5 séries de 10 jump squats + 5 séries de 8 burpees + 5 séries de 12 mountain climbers',
        receita_nome: 'Salada Completa de Atum',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Atum, alface, tomate, ovo cozido, azeitona, azeite, vinagre',
        receita_preparo: 'Monte a salada com todos os ingredientes. Tempere com azeite e vinagre.',
        receita_beneficios: 'Proteína completa, gorduras boas, vitaminas',
        tempo_estimado: 24
    },
    {
        dia: 28,
        titulo: 'Dia 28: Gratidão em Movimento',
        objetivo: 'Agradecer ao seu corpo pela jornada',
        exercicio: '20 minutos de meditação em movimento: caminhada consciente, respiração, gratidão',
        receita_nome: 'Chá Verde com Gengibre e Limão',
        receita_tipo: 'detox',
        receita_ingredientes: 'Chá verde, gengibre fresco, limão, mel opcional',
        receita_preparo: 'Ferva água com gengibre. Adicione chá verde e deixe 3 minutos. Adicione limão.',
        receita_beneficios: 'Termogênico triplo, queima gordura, energizante',
        tempo_estimado: 18
    },
    {
        dia: 29,
        titulo: 'Dia 29: Preparação para o Final',
        objetivo: 'Consolidar todos os aprendizados',
        exercicio: 'Treino misto: 15 min cardio + 10 min força + 10 min alongamento (seu melhor de cada)',
        receita_nome: 'Frango com Legumes Assados',
        receita_tipo: 'emagrecimento',
        receita_ingredientes: 'Peito de frango, batata doce, cenoura, abobrinha, alecrim, azeite',
        receita_preparo: 'Corte tudo em cubos. Tempere com alecrim e azeite. Asse por 30 minutos.',
        receita_beneficios: 'Refeição completa, carboidrato de qualidade, proteína magra',
        tempo_estimado: 35
    },
    {
        dia: 30,
        titulo: 'Dia 30: Celebração da Transformação',
        objetivo: 'Comemorar sua incrível jornada de 30 dias',
        exercicio: '30 minutos de atividade celebratória: dance, pule, comemore! Você conseguiu!',
        receita_nome: 'Smoothie Celebração Detox',
        receita_tipo: 'detox',
        receita_ingredientes: 'Açaí, banana, morango, mirtilos, leite de amêndoas, granola',
        receita_preparo: 'Bata açaí com frutas e leite. Sirva em tigela. Decore com granola e frutas frescas.',
        receita_beneficios: 'Antioxidante supremo, energia, celebração da saúde',
        tempo_estimado: 25
    }
];

// Função para popular o banco
const seedDatabase = async () => {
    try {
        console.log('🌱 Iniciando seed do banco de dados...\n');

        // Inicializar banco
        await initDatabase();

        // Verificar se já existem tarefas
        db.get('SELECT COUNT(*) as count FROM tarefas_diarias', [], (err, row) => {
            if (err) {
                console.error('❌ Erro ao verificar tarefas:', err);
                return;
            }

            if (row.count > 0) {
                console.log(`⚠️  Já existem ${row.count} tarefas no banco.`);
                console.log('💡 Deseja limpar e recriar? Execute: DELETE FROM tarefas_diarias;\n');
                db.close();
                return;
            }

            // Inserir todas as tarefas
            const stmt = db.prepare(`
        INSERT INTO tarefas_diarias (
          dia, titulo, objetivo, exercicio, 
          receita_nome, receita_tipo, receita_ingredientes, 
          receita_preparo, receita_beneficios, tempo_estimado
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

            let inseridos = 0;
            tarefas.forEach((tarefa) => {
                stmt.run(
                    tarefa.dia,
                    tarefa.titulo,
                    tarefa.objetivo,
                    tarefa.exercicio,
                    tarefa.receita_nome,
                    tarefa.receita_tipo,
                    tarefa.receita_ingredientes,
                    tarefa.receita_preparo,
                    tarefa.receita_beneficios,
                    tarefa.tempo_estimado,
                    (err) => {
                        if (err) {
                            console.error(`❌ Erro ao inserir dia ${tarefa.dia}:`, err);
                        } else {
                            inseridos++;
                            console.log(`✅ Dia ${tarefa.dia}: ${tarefa.titulo}`);
                        }
                    }
                );
            });

            stmt.finalize((err) => {
                if (err) {
                    console.error('❌ Erro ao finalizar:', err);
                } else {
                    console.log(`\n🎉 Seed concluído! ${inseridos} tarefas inseridas com sucesso!`);
                    console.log('🚀 Inicie o servidor com: npm start\n');
                }
                db.close();
            });
        });
    } catch (error) {
        console.error('❌ Erro no seed:', error);
        process.exit(1);
    }
};

// Executar seed
seedDatabase();
