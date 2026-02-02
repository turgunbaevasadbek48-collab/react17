import { banner_list } from '../../data/data';
import get3 from '../../assets/get3.png';
import get4 from '../../assets/get4.png';
import get5 from '../../assets/get5.png';
import get6 from '../../assets/get6.png';
import get7 from '../../assets/get7.png';
import get8 from '../../assets/get8.png';

const Banner = () => {
  return (
    <div style={{
      width: 742,
      height: 1048,
      paddingTop: 38,
      paddingLeft: 30,
      backgroundColor: "#DBDBDB",
    }}>
      {banner_list.map((inles, banner) => {
        return (
          <div key={banner}>
            <div style={{display: "flex"}}>
              <h2 style={{fontSize: 28,}}>{inles.h2}</h2>
              <img style={{marginTop: -5, marginLeft: 432,}} src={get4} alt="" />
            </div>
            <br />
            <div style={{display: "flex", width: 682, height: 262, gap: 10,}}>
              <div style={{
                width: 214,
                height: 262,
                padding: 20,
                color: "#FDFDFD",
                borderRadius: 10,
                backgroundColor: "#01406D", 
              }}>
                <img style={{
                  width: 174,
                  height: 118,
                }} src={get3} alt="" />
                <h4>{inles.h4}</h4>
                <p>{inles.p}</p>
                <br />
                <img src={get5} alt="" />
              </div>
              {inles.banner_link.map((intl, banners) => {
                return (
                  <div style={{
                    width: 214,
                    height: 262,
                    padding: 20,
                    borderRadius: 10,
                    backgroundColor: "#FDFDFD",
                    }} key={banners}>
                    <img style={{
                      width: 174,
                      height: 118,
                    }} src={get3} alt="" />
                    <h4>{intl.h4}</h4>
                    <p>{intl.p}</p>
                    <br />
                    <img src={get5} alt="" />
                  </div>
                )
              })};
            </div>
            <br />
            <div style={{
              display: "flex",
              width: 682,
              height: 385,
              gap: 10,
            }}>
              <div style={{
                width: 329,
                height: 385,
                padding: 20,
                borderRadius: 10,
                backgroundColor: "#FDFDFD",
              }}>
                <h2>{inles.h3}</h2>
                <img style={{
                  width: 289,
                  height: 296,
                }} src={get6} alt="" />
              </div>
              <div style={{
                width: 329,
                height: 385,
                padding: 20,
                borderRadius: 10,
                backgroundColor: "#FDFDFD",
              }}>
                <h2>{inles.h5}</h2>
                <br />
                <br />
                <img style={{
                  width: 289,
                  height: 296,
                }} src={get7} alt="" />
              </div>
            </div>
            <br />
            <br />
            <div style={{
              width: 670,
              height: 243,
              padding: 20,
              borderRadius: 10,
              backgroundColor: "#FDFDFD",
            }}>
              <h2>{inles.h6}</h2>
              <br />
              <img style={{
                width: 630,
                height: 150,
              }} src={get8} alt="" />
            </div>
          </div>
        )
      })}
    </div>
  )
};

export default Banner;