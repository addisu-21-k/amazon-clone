import React, {  useState,useContext } from 'react';
import { Link,useLocation,useNavigate } from 'react-router-dom';
import amazonLogo from '../../../public/amazon-logo-black.jpg';
import styles from './Auth.module.css';
import {auth} from '../../Utility/firebase'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import {DataContext} from '../../DataProvider/DataProvider'
import { Type } from '../../Utility/action.type';
import {ClipLoader} from 'react-spinners'
function Auth() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("")
  const [{user},dispatch]=useContext(DataContext)


 

  const [isLoading,setIsLoading]=useState({
      signin:false,
      signup:false
  })
  
  const navigate=useNavigate()
  const navStateData=useLocation();//to get path and msg ,redicrect;

 
 
const authHandler=async(e)=>{
         e.preventDefault();
           console.log(e.target.name);

    if(e.target.name==='signin'){
      setIsLoading({...isLoading,signin:true})
      signInWithEmailAndPassword(auth,email,password)
      .then((userInfo)=>{
       
        dispatch({
          type:Type.SET_USER,
          user:userInfo.user
        })
        setIsLoading({...isLoading,signin:false});
        navigate(navStateData?.state?.redirect || "/")//if there is redicrect route go to redirect path (user request) else home page
      }).catch((err)=>{
        console.log(err)
        setError(err.message);
        setIsLoading({...isLoading,signin:false})
      })
    }

    else{
      setIsLoading({...isLoading,signup:true})
        createUserWithEmailAndPassword(auth,email,password)
        .then((userInfo)=>{
          dispatch({
            type:Type.SET_USER,
            user:userInfo.user
          })
          setIsLoading({...isLoading,signup:false})
          navigate(navStateData?.state?.redirect || "/")
        }).catch((err)=>{
          setIsLoading({...isLoading,signup:false})
          setError(err.message)
        })
        
    }

} 



  return (
    <section className={styles.authSection}>
      {/* logo */}
      <Link to="/" className={styles.authLogoLink}>
        <img src={amazonLogo} alt="amazon-logo" className={styles.authLogo} />
      </Link>

      {/* signup/login form */}
      <div className={styles.authContainer}>
        <h1 className={styles.authTitle}>Sign In</h1>
        {
          navStateData?.state?.msg &&(
            <small style={{color:'red',paddingBottom:'5px', marginLeft:"20px", textAlign:"center",fontWeight:"bold"}}>
              {navStateData?.state?.msg}
              </small>
          )
        }
        <form className={styles.authForm}>

          <div className={styles.authFormGroup}>
            <label htmlFor="email" className={styles.authLabel}>Email</label>
            <input  value={email}onChange={(e)=>setEmail(e.target.value)} 
            type="email" id="email" className={styles.authInput} />
          </div>

          <div className={styles.authFormGroup}>
            <label htmlFor="password" className={styles.authLabel}>Password</label>
            <input value={password}onChange={(e)=>setPassword(e.target.value)} 
            type="password" id="password" className={styles.authInput} />
          </div>
          
          <button name="signin" onClick={authHandler} type="submit" className={styles.authBtnSignin}>
            {
              isLoading.signin?(<ClipLoader />):"Sign In"
            }
            </button>
        </form>

        <p className={styles.authText}>
          By continuing, you agree to Amazon's Conditions of Use and Privacy Notice.
        </p>
        <button name="signup" onClick={authHandler} className={styles.authBtnCreate}>
          {
            isLoading.signup? (<ClipLoader />):("Create your Amazon account")
           }</button>
        {
          error && <small style={{paddingTop:"7px",color:"red" }}>{error}</small>
        }
      </div>
    </section>
  );
}

export default Auth;
