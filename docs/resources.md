# Para Profundizar: Recursos y Lecturas

Una colección de recursos organizados por tema para quienes quieren ir más allá de los fundamentos y explorar el ecosistema en profundidad.

---

## Estándares Abiertos

Los pilares del ecosistema: los formatos abiertos que definen cómo los agentes reciben instrucciones y capacidades.

| Recurso                                                                         | Descripción                                                                                                                                              |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [agents.md](https://agents.md/)                                                 | Sitio oficial del estándar AGENTS.md. Especificación, ejemplos de proyectos reales y guía de adopción. Más de 60k proyectos open-source lo usan.         |
| [agentskills.io](https://agentskills.io/home)                                   | Documentación oficial del estándar Agent Skills. Incluye la especificación completa del formato `SKILL.md`, guía de implementación y referencia técnica. |
| [Especificación de Agent Skills](https://agentskills.io/specification)          | Referencia técnica completa del formato `SKILL.md`: campos obligatorios, opcionales, estructura de directorio y reglas de validación.                    |
| [Repositorio agentskills en GitHub](https://github.com/agentskills/agentskills) | Repositorio oficial del estándar. Abierto a contribuciones del ecosistema. Incluye la librería de referencia para validar Skills.                        |

---

## Documentación Oficial por Herramienta

Guías específicas para implementar Skills en cada herramienta o agente.

### Claude (Anthropic)

| Recurso                                                                                                                              | Descripción                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Skills en Claude.ai](https://claude.com/skills)                                                                                     | Página oficial de Skills para usuarios de Claude. Muestra casos de uso empresariales, integraciones (Notion, Box, Canva) y cómo empezar.          |
| [Skills explicadas: los bloques del ecosistema agentico](https://claude.com/blog/skills-explained)                                   | Artículo que contextualiza Skills dentro del ecosistema completo: cómo se relacionan con Prompts, Projects, Subagentes y MCP.                     |
| [Guía completa para construir Skills](https://claude.com/blog/complete-guide-to-building-skills-for-claude)                          | Tutorial exhaustivo de Anthropic: estructura técnica, patrones para Skills standalone y con MCP, cómo testear e iterar.                           |
| [Cómo crear Skills: pasos, limitaciones y ejemplos](https://claude.com/blog/how-to-create-skills-key-steps-limitations-and-examples) | Guía paso a paso con ejemplos reales de Skills (DOCX, brand guidelines, frontend design) y cómo escribir descripciones que activen correctamente. |
| [Repositorio oficial de Skills de Anthropic](https://github.com/anthropics/skills)                                                   | Librería de Skills de producción creadas por Anthropic: `frontend-design`, `brand-guidelines`, `docx-creator`, `skill-creator` y más.             |
| [Skill-creator en GitHub](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)                              | La Skill para crear Skills. Te guía con preguntas para generar la estructura óptima del `SKILL.md`.                                               |

### VS Code / GitHub Copilot

| Recurso                                                                                                         | Descripción                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Agent Skills en VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills)                | Documentación oficial de Microsoft. Cómo crear, estructurar y usar Skills en VS Code con GitHub Copilot. Incluye tabla completa de campos del frontmatter YAML. |
| [Repositorio awesome-copilot](https://github.com/github/awesome-copilot)                                        | Colección comunitaria de Skills, agentes personalizados, instrucciones y prompts para GitHub Copilot.                                                           |
| [Personalización de Copilot: visión general](https://code.visualstudio.com/docs/copilot/customization/overview) | Panel de todas las opciones de personalización de Copilot en VS Code: Skills, instrucciones, prompt files y agentes personalizados.                             |

### Cline

| Recurso                                                             | Descripción                                                                                                                                             |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Skills en Cline](https://docs.cline.bot/customization/skills)      | Documentación oficial de Cline. Explicación de carga progresiva, estructura de directorios, cómo escribir descripciones efectivas y ejemplos prácticos. |
| [Reglas en Cline](https://docs.cline.bot/customization/cline-rules) | Complemento a las Skills: reglas que siempre están activas (equivalente a instrucciones persistentes).                                                  |

---

## Ecosistema y Comunidad

Directorios, registros y colecciones donde descubrir e instalar Skills creadas por la comunidad.

| Recurso                                                                                                              | Descripción                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [skills.sh](https://skills.sh/)                                                                                      | El directorio central del ecosistema open de Agent Skills. Más de 87k descargas totales. Instala Skills con `npx skills add <owner/repo>`. Incluye leaderboard de las Skills más usadas. |
| [Buscar AGENTS.md en GitHub](https://github.com/search?q=path%3AAGENTS.md+NOT+is%3Afork+NOT+is%3Aarchived&type=code) | Búsqueda en GitHub de más de 60.000 archivos AGENTS.md en proyectos reales. Excelente fuente de inspiración para crear el tuyo.                                                          |
| [Agentic AI Foundation](https://aaif.io/)                                                                            | Fundación bajo Linux Foundation que mantiene el estándar AGENTS.md. Publicaciones sobre el futuro del desarrollo agentico.                                                               |

---

## Artículos y Lecturas Recomendadas

Artículos en profundidad sobre el ecosistema agentico, context engineering y mejores prácticas.

| Recurso                                                                                                                                                 | Descripción                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| [Context Engineering for AI Agents](https://www.promptingguide.ai/en/agents/context-engineering)                                                        | Guía de Prompt Engineering Guide sobre cómo gestionar el contexto en sistemas agenticos complejos.                     |
| [Equipping Agents for the Real World with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)    | Artículo técnico de Anthropic Engineering sobre la arquitectura de carga progresiva de Skills y por qué se diseñó así. |
| [Improving skill-creator: Test, measure, and refine Agent Skills](https://claude.com/blog/improving-skill-creator-test-measure-and-refine-agent-skills) | Cómo testear y medir la calidad de tus Skills con métricas y casos de prueba estructurados.                            |
| [Common workflow patterns for AI agents](https://claude.com/blog/common-workflow-patterns-for-ai-agents-and-when-to-use-them)                           | Patrones comunes de workflows para agentes: cuándo encadenar, paralelizar o usar subagentes.                           |
| [Improving Frontend Design through Skills](https://www.claude.com/blog/improving-frontend-design-through-skills)                                        | Caso de estudio real: cómo la Skill `frontend-design` mejora la consistencia y calidad del código de UI generado.      |

---

## Tutoriales Interactivos

Para aprender haciendo, con ejercicios prácticos y ejemplos ejecutables.

| Recurso                                                                                                                                | Descripción                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| [Tutorial interactivo de Prompt Engineering (GitHub)](https://github.com/anthropics/prompt-eng-interactive-tutorial)                   | Tutorial de Anthropic con ejemplos que cubren los conceptos de ingeniería de prompts.              |
| [Tutorial de Prompt Engineering en Google Sheets](https://docs.google.com/spreadsheets/d/19jzLgRruG9kjUQNKtCg1ZjdD6l6weA6qRXG5zLIAhC8) | Versión ligera del tutorial de prompting de Anthropic en formato hoja de cálculo interactiva.      |
| [Skills Cookbook (Anthropic)](https://platform.claude.com/cookbook/skills-notebooks-01-skills-introduction)                            | Notebooks ejecutables que muestran cómo usar la API de Skills de Anthropic paso a paso.            |
| [Prompt Engineering Guide — Técnicas](https://www.promptingguide.ai/es/techniques)                                                     | Guía completa de todas las técnicas de prompting: Zero-Shot, Few-Shot, CoT, ToT, ReAct, RAG y más. |
