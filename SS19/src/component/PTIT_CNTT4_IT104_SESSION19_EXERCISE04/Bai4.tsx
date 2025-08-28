import React, {useState} from 'react'

export default function SimpleForm() {
    const [data, SetData] = useState({name: '', email: ''});
    const [error, SetError] = useState({name: '', email: ''});
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
        const {name, value} = e.target;
        if (value === '') {
            SetError({...error, [name]: `${name} không được bỏ trống`});
        } else{
            SetError({...error, [name]: ''});
        } if (value !== '' && name === 'email' && (value.includes('@')) && value.indexOf('@') != 0) {
                SetError({...error, email: ''});
        } else{
            SetError({...error, email: 'Email không đúng định dạng'})
        }
        SetData({...data, [name]: value})
    };
  return (
    <div>
      <div>
        <input type="text" placeholder='Họ và tên...' name= "name" onChange={handleChange}/>
        <p style={{color: 'red'}}>{error.name}</p>
      </div>
      <div>
        <input type="text" placeholder='Nhập email' name= "email" onChange={handleChange}/>
        <p style={{color: 'red'}}>{error.email}</p>
      </div>
      <button>Save</button>
    </div>
  )
}
