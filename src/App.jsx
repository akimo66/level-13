import { useState } from 'react'
import './App.css'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'

function App() {
  const [cart, setCart] = useState([
    { userId: 1, name: 'number-1' },
    { userId: 2, name: 'number-2' },
    { userId: 3, name: 'number-3' },
  ])

  const handleDragEnd = (result) => {
    if (!result.destination) return

    const NewCart = Array.from(cart)
    const [movedId] = NewCart.splice(result.source.index, 1)
    NewCart.splice(result.destination.index, 0, movedId)
    setCart(NewCart)

  }

  return (
    <>
    <h1 >drop&drag</h1>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId='cart'>
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              style={{
                background:'#f0f0f0',
                padding:'10px'
              }}
            >
              {cart.map((item, index) => (
                <Draggable key={item.userId} draggableId={String(item.userId)} index={index}>
                  {(provided,snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.dragHandleProps}
                      {...provided.draggableProps}
                      style={{
                        ...provided.draggableProps.style,
                        padding: '10px',
                        margin: '5px 0',
                        background: '#fff',
                        borderRadius: '5px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                        background:snapshot.isDragging?'gray':'#fff'
                      }}
                    >
                      {item.name}
                    </div>

                  )}

                </Draggable>
              ))}


              {provided.placeholder}
            </div>
          )}

        </Droppable>
      </DragDropContext>
    </>
  )
}

export default App