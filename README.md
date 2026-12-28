# 🌌 Arquivo Galáctico — 50 Anos de Guerra das Estrelas (1977–2027)

Aplicação web desenvolvida para celebrar o **50º aniversário do lançamento de *Star Wars* (*Guerra das Estrelas*)**, permitindo que fãs registrem suas memórias, eras favoritas e homenagens em um arquivo interativo.

O foco técnico do projeto é a aplicação de **arquitetura em camadas** em um projeto **Next.js (App Router)** com **TypeScript**, validação rigorosa de dados e separação clara de responsabilidades.

---

## ✨ Funcionalidades

- **Linha do tempo comemorativa** celebrando as eras da saga (1977–2027).
- **Registro de homenagens e memórias** com validação em tempo real via Zod + React Hook Form.
- **Gerenciamento de estado e persistência** encapsulado em hooks personalizados (`useTributes` e `useTributeForm`).
- **Visualização estilizada por Lado da Força** (Luz, Sombrio e Cinza) com Tailwind CSS.
- **Remoção e listagem** de registros salvos localmente (`localStorage`).

---

## 🛠️ Tecnologias Utilizadas

- **[Next.js](https://nextjs.org/)** (App Router)
- **[React](https://react.dev/)** (Hooks & Custom Hooks)
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Tailwind CSS](https://tailwindcss.com/)**
- **[React Hook Form](https://react-hook-form.com/)**
- **[Zod](https://zod.dev/)** + `@hookform/resolvers`

---

## 🏗️ Arquitetura em Camadas

O projeto foi organizado separando **Domínio**, **Infraestrutura**, **Aplicação** e **Apresentação** diretamente na raiz, facilitando manutenção, testes e uma futura troca do `localStorage` por uma API real.

```text
├── app/                          # Roteamento e páginas (Next.js App Router)
│   ├── icon.svg                  # Favicon do projeto
│   ├── layout.tsx
│   ├── page.tsx                  # Página principal
│   └── homenagem/
│       └── page.tsx              # Página do formulário de registro
│
├── domain/                       # Regras puras, contratos e schemas Zod
│   └── tribute/
│       ├── tribute.schema.ts     # Validação e inferência de tipos
│       └── tribute.types.ts      # Interfaces de domínio
│
├── infrastructure/               # Acesso a dados (localStorage / futuras APIs)
│   └── repositories/
│       └── tribute.repository.ts
│
├── application/                  # Casos de uso e Custom Hooks
│   └── hooks/
│       ├── useTributes.ts        # CRUD e sincronização de estado
│       └── useTributeForm.ts     # Integração React Hook Form + Zod
│
└── presentation/                 # Componentes de UI puros (Tailwind CSS)
    └── components/
        ├── TributeForm.tsx
        └── TributeCard.tsx

```

### Intalações:

- React Hook Form: `npm install react-hook-form`
- Zod: `npm instal zod`
- Resover: `npm install @hookform/resolvers`

--- 
## 🧩 Comandos e APIs Essenciais

### React Hook Form

Pense nele como o **gerente do formulário** (inputs, foco, envio, reset e erros).

| Comando / API | O que faz na prática |
| :--- | :--- |
| `useForm({ defaultValues, resolver })` | Inicia o formulário e devolve os métodos de controle |
| `register("campo")` | Conecta um `<input>`, `<select>` ou `<textarea>` ao formulário |
| `handleSubmit(onValid, onInvalid?)` | Intercepta o `submit`, roda a validação e só chama `onValid` se estiver tudo certo |
| `formState.errors` | Objeto com as mensagens de erro de cada campo |
| `formState.isSubmitting` | Booleano útil para desabilitar botão enquanto envia |
| `reset(values?)` | Limpa os campos ou restaura valores padrão |
| `watch("campo")` | Observa o valor de um campo em tempo real (ex.: contador de caracteres) |
| `setValue("campo", valor)` | Altera o valor de um campo via código |

### Zod

Pense nele como o **fiscal das regras** (define o formato dos dados e valida antes de aceitar).

| Comando / API | O que faz na prática |
| :--- | :--- |
| `z.object({ ... })` | Define o schema de um objeto (ex.: dados de uma homenagem) |
| `z.string()` / `z.number()` / `z.enum([...])` | Declara o tipo esperado do campo |
| `.min(n, msg)` / `.max(n, msg)` | Regras de tamanho (texto) ou valor mínimo/máximo (número) |
| `.optional()` / `.nullable()` | Permite campo ausente ou `null` |
| `z.infer<typeof schema>` | Gera o `type` TypeScript automaticamente a partir do schema |
| `schema.safeParse(data)` | Valida sem estourar exceção; retorna `{ success, data/error }` |
| `schema.parse(data)` | Valida e lança `ZodError` se falhar (bom para APIs/repositórios) |

> **Resumo:** **Zod** diz *o que é válido*; **React Hook Form** cuida *do DOM e do envio*; **`zodResolver`** (`@hookform/resolvers`) liga os dois no `useForm`.

---

## Comandos para rodar o projeto


- `npm run dev:web`
- `npm run dev:api`


ou pelo workspace

- `npm --workspace=apps/web run dev`


