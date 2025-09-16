interface UpdateStateRequest {
    state: State,
    timetableList: ATimetableList,
}

export default defineEventHandler(async (event) => {
    const body: UpdateStateRequest = await readBody(event);
    
    body.state.lessons = [];

    for (const timetableInstance of body.timetableList) {
        for (const timetable of timetableInstance.timetable) {
            console.log(timetable.date_end);
            body.state.week = {
                number: timetable.week_number,
                dateStart: dateToISO(timetable.date_start),
                dateEnd: dateToISO(timetable.date_end),
            };

            for (const group of timetable.groups) {
                if (!body.state.profiles.find(p => p.name === group.group_name)) {
                    body.state.profiles.push({
                        type: 'group',
                        name: group.group_name,
                        meta: { course: group.course },
                    });
                }

                for (const day of group.days) {
                    if (!day.lessons) continue;

                    for (const lesson of day.lessons) {
                        for (const teacher of lesson.teachers) {
                            if (!body.state.profiles.find(p => p.name === teacher.teacher_name)) {
                                body.state.profiles.push({
                                    type: 'teacher',
                                    name: teacher.teacher_name,
                                    meta: {},
                                });
                            }
                        }

                        for (const auditory of lesson.auditories) {
                            if (!body.state.profiles.find(p => p.name === auditory.auditory_name)) {
                                body.state.profiles.push({
                                    type: 'auditory',
                                    name: auditory.auditory_name,
                                    meta: {},
                                });
                            }
                        }

                        body.state.lessons.push({
                            date: dateToISO(lesson.date),
                            week: body.state.week.number,
                            weekday: day.weekday,
                            subject: lesson.subject,
                            subgroup: lesson.subgroup,
                            number: lesson.time,
                            timeStart: lesson.time_start,
                            timeEnd: lesson.time_end,
                            group: group.group_name,
                            teacher: lesson.teachers[0].teacher_name,
                            auditory: lesson.auditories[0].auditory_name,
                        });
                    }
                }
            }
        }
    }

    return body.state;
});