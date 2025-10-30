import StaffModel from "@/models/staff";
import { connectToDatabase } from "./mongoose";
import { error } from "console";

export async function createStaff() {
    await connectToDatabase();
    const staffs = [
      {
        name: "Alice Johnson",
        role: "Software Engineer",
        email: "alice.johnson@example.com",
        status: "active",
      },
      {
        name: "Brian Smith",
        role: "Product Manager",
        email: "brian.smith@example.com",
        status: "on_leave",
      },
      {
        name: "Carla Reyes",
        role: "UX Designer",
        email: "carla.reyes@example.com",
        status: "active",
      },
      {
        name: "David Kim",
        role: "DevOps Engineer",
        email: "david.kim@example.com",
        status: "on_leave",
      },
    ];

    StaffModel.insertMany(staffs).then((users) => {
        console.log("users added", users)
    }).catch((error) => {
        console.error("Error inserting users", error)
    })

}

export async function fetchStaffs() {
    await connectToDatabase();
    return StaffModel.find({}).select("name role email status").lean()
}