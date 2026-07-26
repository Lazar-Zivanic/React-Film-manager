import { useState } from 'react';



function Checkbox() {
    const [checked, setChecked] = useState(false);
  
    return (
        <input type="checkbox"
          defaultChecked={checked}
          onChange={() => setChecked(!checked)}
        />
      
    );
  }
  export default Checkbox