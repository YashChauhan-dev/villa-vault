import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <>
        <div className="row-3" style={{backgroundColor:"#ebebeb", height:"8rem" , textAlign:"center", paddingTop:"1.5rem"}}>
            <div className="col mb-1">
                <i class="fa-brands fa-square-facebook" style={{fontSize:"1.3rem"}}></i>
                <i class="fa-brands fa-square-instagram" style={{fontSize:"1.3rem"}}></i>
                <i class="fa-brands fa-square-linkedin" style={{fontSize:"1.3rem"}}></i>
            </div>
            <div className="col mb-1">
                &copy; Villa Vault Private Limited
            </div>
            <div className="col">
                <Link style={{textDecoration:"none", color:"#222222"}}>Privacy</Link>
                <Link style={{textDecoration:"none", color:"#222222"}}>Terms</Link>
            </div>
        </div>
        </>
    )
};

export default Footer;