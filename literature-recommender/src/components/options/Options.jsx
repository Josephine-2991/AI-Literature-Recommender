import React from 'react';
import './Options.css';



function SelectOptions(id, placeholder, options) {


  return (
    <section className="literature-options">
      
      <select name="" className="options-select">
            
    
            {
              options.map((value, index={id}) => <option key={index} value={value} placeholder={placeholder}>{options}</option>)   
            
            }
      </select>    

      <select name="" className="options-select">
    
            {
              options.map((optionValue, index) => <option key={index} value={optionValue} />)   
            
            }
      </select>   


      <button id="recommend-botton">Recommend</button>

      <p>fffffffff</p>

      <input type="textarea" width={{}}/>
    </section>
  );
}

export default SelectOptions;