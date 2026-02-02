import { footer_list } from "../../data/data";
import get9 from '../../assets/get9.png';
import get10 from '../../assets/get10.png';
import get11 from '../../assets/get11.png';

const Footer = () => {
  return (
    <div style={{
      paddingTop: 35,
      paddingRight: 43,
      backgroundColor: "#DBDBDB",
    }}>
      {footer_list.map((item, footer) => {
        return (
          <div style={{
            width: 352,
            height: 1000,
            paddingTop: 20,
            borderRadius: 10,
            backgroundColor: "#FDFDFD",
          }} key={footer}>
            <h2 style={{
              marginLeft: 30,
            }}>{item.h2}</h2>
            <img style={{
              width: 348,
              height: 353,
              marginTop: -20,
            }} src={get9} alt="" />
            <img style={{
              width: 352,
              height: 259,
            }} src={get10} alt="" />
            <img style={{
              width: 352,
              height: 363,
            }} src={get11} alt="" />
          </div>
        )
      })};
    </div>
  )
};

export default Footer;