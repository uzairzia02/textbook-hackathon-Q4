#!/bin/bash
set -e

echo "Starting code example validation..."

# Build Docker image
docker build -t code_validator -f Dockerfile .

# Run validation for ROS 2 examples
echo "Validating ROS 2 examples..."
docker run --rm code_validator bash -c "python3 ros2/talker.py"

# Run validation for Isaac Sim examples (placeholder - would need Isaac Sim installed in Docker)
echo "Validating Isaac Sim examples..."
docker run --rm code_validator bash -c "python3 isaac_sim/hello_world.py"

echo "Code example validation completed."
