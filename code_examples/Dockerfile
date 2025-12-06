# Dockerfile for automated code example validation
FROM python:3.9-slim-buster

WORKDIR /app

# Install common ROS 2 dependencies (adjust as needed for specific examples)
RUN apt-get update && apt-get install -y \
    build-essential \
    python3-pip \
    python3-colcon-common-extensions \
    ros-humble-ros-base \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Placeholder for copying code examples
# COPY . .

CMD ["bash"]
