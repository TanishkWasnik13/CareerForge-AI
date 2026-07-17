import {createContext} from "react"

export const AuthContext = createContext();

export const AuthProvidedr = ({children})=>{
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
}