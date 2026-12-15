import React, { useState } from 'react';

const Ex1_LocalStorage: React.FC = () => {
    const [msg, setmsg] = useState<string>('');
    const [storedMsg, setstoredMsg] = useState<string | null>('');
    const saveLocalStorage = () => {
       // localStorage.setItem("msg", msg);
       sessionStorage.setItem("msg", msg);
        setstoredMsg(msg);
    };
    const deleteStorage = () => {
       // localStorage.removeItem("msg");
         sessionStorage.removeItem("msg");
        setstoredMsg(null);
    };

    return (
        <div>
<input type="text" name="msg" id="msg" onChange={e => setmsg(e.target.value)}/>
<button onClick={saveLocalStorage}>save</button>
<button onClick={deleteStorage} >delete</button>
        </div>
    );
};

export default Ex1_LocalStorage;