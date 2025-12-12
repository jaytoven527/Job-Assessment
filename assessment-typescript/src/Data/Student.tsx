import React, {useMemo} from "react";
import { calculateStudentAverage, IStudent } from "./calc/calculateStudentAverage";

export default function Student ({record: studentRecord}:{record: IStudent}) {
    const studentGrades = studentRecord;
    const average = useMemo(() => {
        if(!studentGrades.grades) return null;
        return calculateStudentAverage(studentGrades)
    }, [studentGrades.grades])

    return (
       <div className="record">
          
       </div>    
    );
}
