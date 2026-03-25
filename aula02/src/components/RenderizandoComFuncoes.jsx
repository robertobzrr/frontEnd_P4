import React from 'react'

const RenderizandoComFuncoes = () => {
      function escolhaDeEstado(siglaDoEstado){
        if (siglaDoEstado === "PB"){
            return <h1>Paraíba</h1>
        } else {
            return <h1>Outro estado...</h1>
        }
    }


  return (
    <div>
        {escolhaDeEstado("PE")}
    </div>
  )

}

export default RenderizandoComFuncoes