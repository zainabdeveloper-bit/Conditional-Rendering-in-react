import React, { useState } from "react";

function ConditionalRendering() {
//   const [vote, setVote] = useState(false);
const [age, setage] = useState(40);
//Not Recommended
//   if (vote) {
//     return (
//       <div>
//         <h2>You can vote</h2>
//       </div>
//     );
//   } else {
//     return (
//       <div>
//         <h2>You cannot vote</h2>
//       </div>
//     );
//   }
return(
    <div>
        {/* {vote && <h2>You can vote</h2> } */}
        {/* {age > 18? <h2>Age is greater than 18 </h2> : <h2> your age is less than 18</h2>} */}
        
        {age == 10 ? <h2>you are kid. </h2> : age == 20 ? <h2> you are young</h2>:<h2>Your age is greater than 30</h2>}
    </div>
)
}


export default ConditionalRendering;