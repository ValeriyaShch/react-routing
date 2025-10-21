import Button from "../../common/Button/Button";

import { ADD_NEW_COURSE_TEXT } from "../../constants";

function EmptyCourseList() {
    return (
        <div>
            <h2>Course List is Empty</h2>
            <p>Please use "Add New Course" button to add your first course</p>
            <Button
                buttonText={ADD_NEW_COURSE_TEXT}
                className="primary-button"
            />
        </div>
    );
}

export default EmptyCourseList;
