# Exemplo de Reducer com TypeScript

Este projeto contém um exemplo simples de **reducer** em TypeScript para gerenciar uma lista de itens.  
Ele segue o padrão do React `useReducer`, mas pode ser usado em qualquer projeto TypeScript ou JavaScript moderno.

## O que é um reducer?

Um **reducer** é uma função pura que recebe dois parâmetros:
- **state**: o estado atual.
- **action**: uma instrução descrevendo a mudança desejada.

O reducer retorna **um novo estado**, sem modificar o estado anterior diretamente (imutabilidade).

---

## Estrutura do projeto

- **types/Item.ts** → define o tipo `Item` (id, texto, status concluído).
- **reducers/listReducer.ts** → contém a lógica do reducer.
- **componentes React (opcional)** → podem usar o `listReducer` com `useReducer`.

---

## Código do reducer

```ts
import { Item } from "@/types/Item";

type AddAction = {
    type: 'add';
    payload: { text: string };
}

type EditTextAction = {
    type: 'editText';
    payload: { id: number; newText: string };
}

type ToggleDoneAction = {
    type: 'toggleDone';
    payload: { id: number };
}

type RemoveAction = {
    type: 'remove';
    payload: { id: number };
}

type ListActions = AddAction | EditTextAction | ToggleDoneAction | RemoveAction;

export const listReducer = (list: Item[], action: ListActions): Item[] => {
    switch(action.type){
        case 'add':
            return [...list, { id: (list.length + 1), text: action.payload.text, done: false }];
        
        case 'editText':
            return list.map(item =>
                item.id === action.payload.id
                    ? { ...item, text: action.payload.newText }
                    : item
            );

        case 'toggleDone':
            return list.map(item =>
                item.id === action.payload.id
                    ? { ...item, done: !item.done }
                    : item
            );

        case 'remove':
            return list.filter(item => item.id !== action.payload.id);

        default:
            return list;
    }
};
