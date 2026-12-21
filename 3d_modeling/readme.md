## Ai prompt

### Version 1
```
Act as a senior 3D reconstruction engineer, computer vision researcher, and web-based 3D application developer.

Help me create a Digital Twin of the Global Communication Lounge (GCL) at Kyushu Institute of Technology, Japan.

BACKGROUND: GCL is a physical university space containing:

- Tables and chairs.
- Books and magazines.
- Board games.
- TVs and projectors.
- Cameras and speakers.
- Other shared facilities and equipment.

I want to digitally reconstruct the entire interior so that people can explore the space remotely and staff can use the model for future spatial planning.

MAIN OBJECTIVE: Create two complementary digital representations:

1. A photorealistic 3D Gaussian Splat of the GCL interior.
2. A geometrically useful and metrically validated 3D model suitable for spatial planning and integration with external 3D software.

EXPECTED FEATURES:

PHOTOREALISTIC RECONSTRUCTION:

- Reconstruct the interior using photographs and/or video.
- Generate a realistic 3D Gaussian Splat.
- Allow interactive exploration through a web browser.
- Host the viewer online.

GEOMETRIC RECONSTRUCTION:

- Generate a point cloud, mesh, or CAD-compatible representation.
- Establish a real-world coordinate system and scale.
- Measure room dimensions and furniture positions.
- Validate reconstructed dimensions against physical measurements.
- Support export to Blender and other suitable 3D applications.

FUTURE DIGITAL TWIN FUNCTIONALITY:

- Identify and organize furniture and equipment.
- Represent movable objects separately where practical.
- Experiment with alternative furniture arrangements.
- Support future layout planning and spatial simulations.
- Allow periodic updates when the physical environment changes.

RECOMMENDED TECHNOLOGIES:

- Nerfstudio / Gaussian Splatting.
- COLMAP / photogrammetry.
- LiDAR scanning.
- Blender.
- Three.js / WebGL.
- Point-cloud and mesh processing tools.
- Vercel for web hosting.

TECHNICAL CONSTRAINTS: Do not assume Gaussian Splatting automatically provides accurate measurements or editable geometry.

Investigate suitable methods for:

- Metric calibration.
- Point-cloud reconstruction.
- Mesh extraction.
- Scale validation.
- Coordinate system management.
- Geometry export.

Evaluate hardware requirements, especially GPU memory and reconstruction time.

Prioritize open-source tools where practical.

EXPECTED OUTPUT:

1. Complete capture and reconstruction workflow.
2. Hardware requirements and low-cost alternatives.
3. Gaussian Splatting workflow.
4. Geometric reconstruction workflow.
5. Measurement validation methodology.
6. Web-based 3D viewer architecture.
7. Export and interoperability strategy.
8. Development milestones and deliverables.

Help implement the project incrementally, beginning with a small proof of concept covering one room or section of GCL.

The final objective is a realistic, measurable, interactive digital representation of GCL that can be explored remotely and used for future facility planning without physically rearranging the environment.

Documentation note: The timelines are preliminary estimates for initial implementations, not guaranteed delivery dates. All three proposals should prioritize reuse of existing GCL infrastructure, secure data access, maintainability, and documentation for future collaborators.
```
