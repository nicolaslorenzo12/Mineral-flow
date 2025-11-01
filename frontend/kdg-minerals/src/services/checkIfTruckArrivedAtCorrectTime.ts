import axios from "axios";

const BASE_URL = `http://localhost:8090/api/truck/`;

export async function checkTruckArrived(licensePlateNumber: string) {
        const {data} = await axios.post(`${BASE_URL}${licensePlateNumber}/check`, licensePlateNumber, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return data;
}
