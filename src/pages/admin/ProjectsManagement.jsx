import { useEffect, useState } from "react";

import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";

import {
getProjects,
createProject,
updateProject,
deleteProject
} from "../../api/projectApi";


function ProjectsManagement() {

const [projects, setProjects] = useState([]);
const [editingId, setEditingId] = useState(null);

const [search, setSearch] = useState("");
const [filter, setFilter] = useState("All");

const [loading, setLoading] = useState(true);

const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 5;

const [showModal, setShowModal] = useState(false);

const [form, setForm] = useState({
title: "",
client: "",
category: "Web Development",
description: "",
technology: "",
image: null,
timeline: "",
status: "Published"
});


useEffect(() => {
loadProjects();
}, []);


async function loadProjects() {
try {
setLoading(true);
const response = await getProjects();
setProjects(response.data);
}
catch (error) {
console.log(error);
}
finally {
setLoading(false);
}
}


function handleChange(e) {
setForm({
...form,
[e.target.name]: e.target.value
});
}


function handleImageChange(e) {
setForm({
...form,
image: e.target.files[0]
});
}


function openAddModal() {
setEditingId(null);

setForm({
title: "",
client: "",
category: "Web Development",
description: "",
technology: "",
image: null,
timeline: "",
status: "Published"
});

setShowModal(true);
}


function editProject(project) {
setEditingId(project.id);

setForm({
title: project.title,
client: project.client,
category: project.category,
description: project.description,
technology: project.technology,
image: null,
timeline: project.timeline,
status: project.status || "Published"
});

setShowModal(true);
}


async function handleSubmit(e) {
e.preventDefault();

try {

const formData = new FormData();

formData.append("title", form.title);
formData.append("client", form.client);
formData.append("category", form.category);
formData.append("description", form.description);
formData.append("technology", form.technology);
formData.append("timeline", form.timeline);
formData.append("status", form.status);

if (form.image) {
formData.append("image", form.image);
}


if (editingId) {

const response = await updateProject(editingId, formData);

setProjects(
projects.map(item =>
item.id === editingId ? response.data : item
)
);

} else {

const response = await createProject(formData);

setProjects([...projects, response.data]);
}

setShowModal(false);

setForm({
title: "",
client: "",
category: "Web Development",
description: "",
technology: "",
image: null,
timeline: "",
status: "Published"
});

setCurrentPage(1);

}
catch (error) {
console.log(error);
alert("Project operation failed");
}
}


async function removeProject(id) {
try {
await deleteProject(id);

setProjects(
projects.filter(item => item.id !== id)
);

setCurrentPage(1);
}
catch (error) {
alert("Delete failed");
}
}


/* FILTER + SEARCH */
const filteredProjects = projects
.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
.filter(p => filter === "All" ? true : p.category === filter);


/* PAGINATION */
const indexOfLast = currentPage * itemsPerPage;
const indexOfFirst = indexOfLast - itemsPerPage;

const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast);

const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);


return (

<div className="admin-container">

<Sidebar />

<div className="admin-main">

<Topbar />

<div className="admin-content">

{/* HEADER */}
<div className="d-flex justify-content-between align-items-center mb-3">

<h2>Projects Management</h2>

<button className="btn btn-primary" onClick={openAddModal}>
+ Add Project
</button>

</div>


{/* SEARCH + FILTER */}
<div className="row mb-3">

<div className="col-md-6">
<input
className="form-control"
placeholder="Search projects..."
value={search}
onChange={(e) => setSearch(e.target.value)}
/>
</div>

<div className="col-md-4">
<select
className="form-select"
value={filter}
onChange={(e) => setFilter(e.target.value)}
>
<option>All</option>
<option>Web Development</option>
<option>Mobile App</option>
<option>Cloud</option>
<option>AI Solutions</option>
</select>
</div>

</div>


{/* TABLE */}
<div className="card p-3">

{loading ? (
<p>Loading...</p>
) : (

<div className="table-responsive">

<table className="table table-hover">

<thead>
<tr>
<th>Image</th>
<th>Title</th>
<th>Client</th>
<th>Category</th>
<th>Status</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{currentProjects.map(project => (

<tr key={project.id}>

<td>
{project.image && (
<img
src={project.image}
alt=""
width="60"
height="40"
style={{ objectFit: "cover", borderRadius: "6px" }}
/>
)}
</td>

<td>{project.title}</td>
<td>{project.client}</td>
<td>{project.category}</td>

<td>
<span className={
project.status === "Published"
? "badge bg-success"
: "badge bg-warning"
}>
{project.status}
</span>
</td>

<td>

<button
className="btn btn-warning btn-sm me-2"
onClick={() => editProject(project)}
>
Edit
</button>

<button
className="btn btn-danger btn-sm"
onClick={() => removeProject(project.id)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

)}

</div>


{/* PAGINATION */}
<div className="d-flex justify-content-between mt-3">

<div>
Page {currentPage} of {totalPages}
</div>

<div>

<button
className="btn btn-outline-primary btn-sm me-2"
disabled={currentPage === 1}
onClick={() => setCurrentPage(currentPage - 1)}
>
Prev
</button>

<button
className="btn btn-outline-primary btn-sm"
disabled={currentPage === totalPages}
onClick={() => setCurrentPage(currentPage + 1)}
>
Next
</button>

</div>

</div>

</div>
</div>


{/* MODAL */}
{showModal && (
<div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>

<div className="modal-dialog">

<div className="modal-content p-3">

<div className="d-flex justify-content-between mb-2">

<h5>
{editingId ? "Edit Project" : "Add Project"}
</h5>

<button
className="btn-close"
onClick={() => setShowModal(false)}
/>

</div>


<input
className="form-control mb-2"
name="title"
placeholder="Title"
value={form.title}
onChange={handleChange}
/>

<input
className="form-control mb-2"
name="client"
placeholder="Client"
value={form.client}
onChange={handleChange}
/>

<select
className="form-select mb-2"
name="category"
value={form.category}
onChange={handleChange}
>
<option>Web Development</option>
<option>Mobile App</option>
<option>Cloud</option>
<option>AI Solutions</option>
</select>

<textarea
className="form-control mb-2"
name="description"
placeholder="Description"
value={form.description}
onChange={handleChange}
/>

<input
className="form-control mb-2"
name="technology"
placeholder="Technology"
value={form.technology}
onChange={handleChange}
/>

<input
type="file"
className="form-control mb-2"
onChange={handleImageChange}
/>

<input
className="form-control mb-2"
name="timeline"
placeholder="Timeline"
value={form.timeline}
onChange={handleChange}
/>

<select
className="form-select mb-3"
name="status"
value={form.status}
onChange={handleChange}
>
<option>Published</option>
<option>Draft</option>
</select>


<div className="d-flex justify-content-end">

<button
className="btn btn-secondary me-2"
onClick={() => setShowModal(false)}
>
Cancel
</button>

<button
className="btn btn-primary"
onClick={handleSubmit}
>
{editingId ? "Update" : "Save"}
</button>

</div>

</div>

</div>

</div>
)}

</div>

);
}

export default ProjectsManagement;