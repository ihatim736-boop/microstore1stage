import React from 'react'

const SelectedCategory = (select) => {
  return (
  <select alue={select} style={{ height: "40px", padding: "0 10px", width:"250px"}}>
        <option value="all">All Categories</option>
        <option value="laptops">Laptops</option>
<option value="desktop-pc">Desktop PC</option>
<option value="pc-components">PC Components</option>
<option value="pc-accessories">PC Accessories</option>
<option value="monitors">Monitors</option>
<option value="storage">Storage</option>
<option value="network">Network</option>
<option value="software">Software</option>
<option value="gaming">Gaming</option>
<option value="office-tech">Office Tech</option>

    </select>
    
  )
  

}

export default SelectedCategory