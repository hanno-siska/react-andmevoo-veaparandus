import { useContext } from "react";
import { CourseList } from "./CourseList";
import { FavoritesContext } from "../context/FavoritesContext";

export function EndMyLifeNow({showFavorites, visibleCourses}) {
    const {favorites} = useContext(FavoritesContext);

    return (
        <CourseList courses={showFavorites ? visibleCourses.filter(course => {
            return favorites.includes(course.id);
        }) : visibleCourses} />
    );
}