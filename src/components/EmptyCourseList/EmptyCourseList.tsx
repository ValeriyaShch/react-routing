import Button from "../../common/Button/Button";

function EmptyCourseList() {
    return (
        <div>
            <h2>Course List is Empty</h2>
            <p>Please use "Add New Course" button to add your first course</p>
            <Button buttonText="Add new course" />
        </div>
    );
}

export default EmptyCourseList;
