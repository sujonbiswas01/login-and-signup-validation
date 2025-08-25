import { memo, useState } from "react";
import { useNavigate } from "react-router";
function AuthForm() {
  const initial = {
    email: "",
    password: "",
    username:""
  };
  const [isLogin, setIsLogin] = useState(false);
  const [formValue, setformValue] = useState(initial);
  const [formerror, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setformValue({ ...formValue, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validateErrror = validate(formValue);
    setError(validateErrror);
    LoginOpen(formValue)
  };
  function validate(value) {
    let error = {};
    if (!value.email) {
      error.email = "email is requre";
    } else if (!validation(value.email)){
      error.email = "email is invalid";
    }
    if (!value.password) {
      error.password = "password is requre";
    }
    if (!value.username) {
      error.username = "usrname is requre";
    }
    return error;
  }

  function validation(email) {
    const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
    return reg.test(email);
  }

    const navigate=useNavigate()
  const LoginOpen=(values)=>{
    if(formValue.email && formValue.password){
        if(validation(values.email)){
            return navigate("/dashboard")
        }
    }
  }

  const signpuOpen=()=>{
    if(formValue.email && formValue.password && formValue.username ){
            if(validation(formValue.email)){
                setIsLogin(true)  
            }
            
    }
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen bg-black">
        <div className="bg-white px-8 py-6 rounded-xl">
          <div className="flex gap-6">
            <button
              className={`px-8 py-4 text-white rounded-xl ${
                isLogin ? "bg-blue-700" : "bg-black"
              }`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`px-8 py-4 text-white rounded-xl ${
                isLogin ? "bg-black" : "bg-blue-700"
              }`}
            >
              signup
            </button>
          </div>

          <form action="" onSubmit={handleSubmit}>
            {isLogin ? (
              // login

              <>
                <div>
                  <h2 className="py-4 font-bold">Login form</h2>
                  <div className="space-y-3">
                    <input
                      type="email"
                      name="email"
                      placeholder="enter your email"
                      className="w-full outline-none border rounded-xl px-4 py-2"
                      onChange={handleChange}
                      value={formValue.email}
                    />
                    <p className="text-red-600 font-semibold">
                      {formerror.email}
                    </p>
                    <input
                      type="password"
                      name="password"
                      placeholder="enter your password"
                      className="w-full outline-none border rounded-xl px-4 py-2"
                      onChange={handleChange}
                      value={formValue.password}
                    />
                    <p className="text-red-600 font-semibold">
                      {formerror.password}
                    </p>
                    <a href="" className="text-blue-600 flex justify-end">
                      Forgetten password
                    </a>
                    <button onClick={LoginOpen} className="bg-blue-600 px-4 py-2 w-full rounded-xl text-white font-bold cursor-pointer">
                      Login
                    </button>
                    <p className="font-semibold text-center">
                      {" "}
                      don't have an account ?{" "}
                      <span
                        className="text-blue-600 font-semibold"
                        onClick={() => setIsLogin(false)}
                      >
                        signup
                      </span>{" "}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              // sign up
              <>
                <div>
                  <h2 className="font-semibold py-6">signup form</h2>
                  <div className="space-y-3">
                    <input
                      type="text"
                      name="username"
                      placeholder="enter your usrname"
                      className="w-full outline-none border rounded-xl px-4 py-2"
                      onChange={handleChange}
                      value={formValue.username}
                    />
                    <p className="text-red-600 font-semibold">{formerror.username}</p>
                    <input
                      type="email"
                      name="email"
                      placeholder="enter your email"
                      className="w-full outline-none border rounded-xl px-4 py-2"
                      onChange={handleChange}
                      value={formValue.email}
                    />
                    <p className="text-red-600 font-semibold">
                      {formerror.email}
                    </p>
                    <input
                      type="password"
                      name="password"
                      placeholder="enter your password"
                      className="w-full outline-none border rounded-xl px-4 py-2"
                      onChange={handleChange}
                      value={formValue.password}
                    />
                    <p className="text-red-600 font-semibold">
                      {formerror.password}
                    </p>
                    
                    <button onClick={signpuOpen} className="bg-blue-600 px-4 py-2 w-full rounded-xl text-white font-bold cursor-pointer">
                        signup
                    </button>
                   
                  </div>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

export default memo(AuthForm);
