import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

let latestState = {};

const dateToISO = (date: string): string => {
    return dayjs(date, 'D-MM-YYYY').format();
};

export default defineEventHandler(async (event) => {
    if (event.method === 'GET') {
        return latestState;
    }
    
    const body: ATimetableList = await readBody(event);
    const newState: State = {
        week: {number: 0, dateStart: '', dateEnd: ''},
        profiles: [],
        lessons: [],
    };


    for (const timetableInstance of body) {
        for (const timetable of timetableInstance.timetable) {
            console.log(timetable.date_end);
            newState.week = {
                number: timetable.week_number,
                dateStart: dateToISO(timetable.date_start),
                dateEnd: dateToISO(timetable.date_end),
            };

            for (const group of timetable.groups) {
                if (!newState.profiles.find(p => p.name === group.group_name)) {
                    newState.profiles.push({
                        type: 'group',
                        name: group.group_name,
                        meta: { course: group.course },
                    });
                }

                for (const day of group.days) {
                    if (!day.lessons) continue;

                    for (const lesson of day.lessons) {
                        for (const teacher of lesson.teachers) {
                            if (!newState.profiles.find(p => p.name === teacher.teacher_name)) {
                                newState.profiles.push({
                                    type: 'teacher',
                                    name: teacher.teacher_name,
                                    meta: {},
                                });
                            }
                        }

                        for (const auditory of lesson.auditories) {
                            if (!newState.profiles.find(p => p.name === auditory.auditory_name)) {
                                newState.profiles.push({
                                    type: 'auditory',
                                    name: auditory.auditory_name,
                                    meta: {},
                                });
                            }
                        }

                        newState.lessons.push({
                            date: dateToISO(lesson.date),
                            week: newState.week.number,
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

    latestState = newState;
    return newState;
});