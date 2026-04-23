import { createContext, useState, useEffect } from "react"
import axios from "axios"

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currency = 'Rs'
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [doctors, setDoctors] = useState([])

    const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split('_')
        return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    }

    const calculateAge = (dob) => {
        const today = new Date()
        const birthDate = new Date(dob)
        let age = today.getFullYear() - birthDate.getFullYear()
        return age
    }

    const getDoctorsData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/list')
            if (data.success) {
                setDoctors(data.doctors)
            } else {
                console.log(data.message)
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getDoctorsData()

        // ✅ re-fetch every 3 seconds to reflect availability changes
        const interval = setInterval(() => {
            getDoctorsData()
        }, 3000)

        return () => clearInterval(interval)  // cleanup on unmount
    }, [])

    const value = {
        doctors,
        getDoctorsData,
        currency,
        backendUrl,
        slotDateFormat,
        calculateAge,
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider