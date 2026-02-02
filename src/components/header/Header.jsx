import { navbar_list } from '../../data/data';
import get1 from '../../assets/get1.png';
import get2 from '../../assets/get2.png';
import get3 from '../../assets/get3.png';
import { useState } from 'react';

const Header = () => {
  const [Open, setOpen] = useState(true);
  const none = () => {setOpen(!Open);};
  return (
    <header style={{ width: 253, height: 1048, padding: 20,}}
    className={`sidebar ${Open ? 'open' : 'closed'}`}>
      <button style={{cursor: 'pointer', background: 'none', border: "none", }} 
      onClick={none}>{Open ? '❌' : '✅'}</button>
      <h1 style={{display: 'none',}}>Bistro</h1>
      <p style={{display: 'none'}}>menu</p>
      {navbar_list.map((item, index) => {
        return (
          <div style={{
            width: 213,
            height: 590,
          }} key={index}>
            <div style={{display: "flex", width: 213, height: 80,}}>
              <img style={{width: 70, height: 70,}} src={get1} alt="" />
              <h2 style={{fontSize: 28, color: "#01406D", marginTop: 22,}}>{item.h2}</h2>
            </div>
            <br />
            <ul style={{
              alignItems: 'center',
              listStyle: 'none',
            }}>
              {item.nav_link.map((items, idexs) => {
                return (
                  <li style={{
                    display: "flex",
                    width: 210,
                    height: 70,
                    paddingTop: 10,
                    paddingLeft: 20,
                    borderRadius: 10,
                  }} key={idexs}>
                    <div>
                      <img style={{
                        width: 50,
                        height: 50,
                        marginRight: 10,
                      }} src={get2} />
                    </div>
                    <a style={{
                      fontSize: 20,
                      marginTop: 15,
                      color: "#F5F5F5",
                      textDecoration: 'none',
                    }} href="#">{items.a}</a>
                  </li>
                )
              })};
            </ul>
            <div style={{
              width: 197,
              height: 242,
              marginTop: 179,
              padding: 10,
              paddingTop: 20,
              borderRadius: 10,
              backgroundColor: "#F4F4F4",
            }}>
              <img style={{
                width: 150,
                height: 92,
                marginLeft: 10,
              }} src={get3} alt="" />
              <h3>{item.h3}</h3>
              <p style={{width: 140, fontSize: 15, marginLeft: 22, marginTop: 5,}}>{item.p}</p>
              <button style={{
                width: 157,
                height: 40,
                color: "#FDFDFD",
                fontSize: 16,
                marginTop: 10,
                border: "none",
                borderRadius: 10,
                backgroundColor: "#01406D",
              }}>{item.btn}</button>
            </div>
          </div>
        )
      })};
    </header>
  )
};

export default Header;