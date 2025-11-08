//     import React from "react"
//     import { useSelector } from 'react-redux';
//     import {Link} form 'react-router-dom';
//     import {Table} form 'reactstrap';
    
//     export const Cart = () => {
//         const { cartItem,totalPrice}=useSelector((state)=>state.cart);
//       return (
//         <div>
//             <p><Link to="/">Go home</Link></p>

// <Table hover>
//   <thead>
//     <tr>
//       <th>
//         STT
//       </th>
//       <th>
//         Tên sản phẩm
//       </th>
//       <th>
//         Giá
//       </th>
//       <th>
//         Số lượng
//       </th>
//        <th>
//         Tổng tiền
//       </th>
//     </tr>
//   </thead>
//   <tbody>
//     {}
//     <tr>
//       <th scope="row">
//         {index+1}
//       </th>
//       <td>
//         {product.description}
//       </td>
//       <td>
//        {product.price}
//       </td>
//       <td>
//          {product.quatity}
//       </td>
//       <td>
//          {product.quatity*product.price}
//       </td>
//     </tr>

//   </tbody>
// </Table>
//     <h1> Total price:{totalPrice}</h1>
// </div>
// )}