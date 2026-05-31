import { useEffect, useState } from "react";
function About() {
    const [title, setTitle] = useState("CV")
    const [contact, setConstact] = useState({
        name: 'Aissata diop',
        email: "diopaissata895@gmail.com"
    });
    const [skills, setSkills] = useState([
        { id: 1, skill: "software Engineering" },
        { id: 2, skill: "UI Desingn" },
        { id: 3, skill: "Machine Learning" }
    ]);
    useEffect(() => {
        console.log("About component mounted");
    }, []);
    const onDelete = (event) => {
        const skillId = parseInt(event.target.closest('tr').querySelector('th').textContent);
        setSkills(skills.filter(skill => skill.id !== skillId));
    }
    const addSkill = (event) => {
        event.preventDefault();
        const newSkillInput = event.target.elements[0];
        const newSkill = newSkillInput.value.trim();
        if (newSkill) {
            setSkills([...skills, { id: skills.length + 1, skill: newSkill }]);
            newSkillInput.value = '';
        }
    }
    return (
        <div className="card">
            <div className="card-header">
                <label className="card- header"><strong>{title}</strong></label>
            </div>
            <div className="row">
                <div className="col">
                    <ul className="list-group">
                        <li className="list-group-item">{contact.name}</li>

                    </ul>

                    <div className="col">
                        <ul className="list-group">
                            <li className="list-group-item">{contact.email}</li>
                        </ul>
                    </div>
                    <div className="card mt-3">
                        <div className="card-header">
                            <label className="card-header">Skills</label>

                        </div>
                        <form className="m-3" onSubmit={(addSkill)}>
                            <div className="row">
                                <div className="col">
                                    <input type="text" className="form-control" placeholder="new skill" />

                                </div>
                                <div className="col-auto">
                                    <button type="submit" className="btn btn-primary mt-2">Add Skill</button>
                                </div>
                            </div>
                        </form>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th scope="col=">Id</th>
                                    <th scope="col=">Skill</th>
                                    <th scope="col=">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    skills.map(skill =>
                                        <tr key={skill.id}>
                                            <th scope="row">{skill.id}</th>
                                            <td>{skill.skill}</td>
                                            <td>
                                                <button className="btn btn-danger btn-sm" onClick={onDelete}>X</button>
                                            </td>
                                        </tr>
                                    )

                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
};
export default About;