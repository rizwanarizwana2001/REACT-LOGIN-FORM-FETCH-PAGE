import axios from 'axios';
import React, { useState } from 'react';

const Fetch = () => {
  const [formData, setFormData] = useState({
    pro_img: '',
    pro_name: '',
    pro_des: '',
    price: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClick = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, price: Number(formData.price) };
      console.log(payload); // Should show the correct data now
      await axios.post('https://6927f869b35b4ffc5013ad3f.mockapi.io/product', payload);
      alert("Product added successfully");
      // Optional: Clear form after submission
      setFormData({ pro_img: '', pro_name: '', pro_des: '', price: '' });
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleClick}>
        <input
          type='text'
          name='pro_name'
          placeholder='Product name'
          value={formData.pro_name}
          onChange={handleChange}
        />
        <input
          type='text'
          name='pro_des'
          placeholder='Product description'
          value={formData.pro_des}
          onChange={handleChange}
        />
        <input
          type='text'
          name='pro_img'
          placeholder='Product img'
          value={formData.pro_img}
          onChange={handleChange}
        />
        <input
          type='number'
          name='price'
          placeholder='Product price'
          value={formData.price}
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Fetch;
