import {NextResponse, NextRequest} from "next/server";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import User from "@/models/userModels";
import {connect} from "@/dbConfig/dbConfig";

connect();

export async function GET(req: NextRequest){
    try {
        const userId = await getDataFromToken(req);
        if(!userId) throw new Error("Invalid or missing token");

        const user = await User.findById(userId).select("-password");
        if(!user) throw new Error("User not found");

        return NextResponse.json({user}, {status: 200});

    } catch (error: any) {
        return NextResponse.json({message: error.message}, {status: 401});
    }
}