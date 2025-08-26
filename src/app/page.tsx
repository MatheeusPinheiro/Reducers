"use client"
import { listReducer } from "@/reducers/listReducer";
import { useReducer, useState } from "react";


const Page = () => {

  const [list, dispatch] = useReducer(listReducer, []);
  const [addField, setAddField] = useState('')

  const handleAddButton = () => {
    if(addField.trim() === '') return;

    dispatch({
      type:'add',
      payload: {text: addField.trim()}
    })

    setAddField("")
  }

  const handleEdit = (id: number) => {
    const item = list.find(item => item.id === id);
    if(!item) return false;
    const newText = window.prompt('Editar Tarefa', item.text);
    if(!newText || newText.trim() === '') return false;
    
    dispatch({
      type: 'editText',
      payload: {
        id,
        newText
      }
    });
  }

  const handleDelete = (id: number) => {
    if(!window.confirm('Tem certeza que deseja excluir?')) return false;
    dispatch({
      type: 'remove',
      payload:{
        id
      }
    })
  }

  return (
    <div className="container mx-auto">
      <h1 className="text-center text-4xl my-4">Lista de tarefas</h1>

      <div className="max-w-2xl mx-auto flex rounded-md border border-gray-400 p-4 my-4 bg-gray-900">
        <input type="text"
          className="flex-1 rounded-md border boder-white p-3 bg-transparent text-white outline-none"
          placeholder="Digite um item"
          value={addField}
          onChange={e => setAddField(e.target.value)}
        />
        <button onClick={handleAddButton} className="ml-2 p-4 cursor-pointer">Adicionar</button>
      </div>

      {list.length < 1 && 
        <div>Sem itens na lista</div>
      }

      <ul className="max-w-2xl mx-auto">
        {list.map(item => (
          <li 
            className="flex items-center p-3 my-3 border-b border-gray-600"
            key={item.id}
          >
            <input type="checkbox" className="w-6 h-6 mr-4" checked={item.done} onClick={()=> dispatch({type: 'toggleDone', payload:{id: item.id} })} />
            <p className="flex-1 text-lg">{item.text}</p>
            <button onClick={()=> handleEdit(item.id)} className="ml-2 hover:underline">Editar</button>
            <button className="ml-2 hover:underline" onClick={()=> handleDelete(item.id)}>Excluir</button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Page;