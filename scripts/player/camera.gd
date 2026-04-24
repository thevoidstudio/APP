extends Camera3D

const MOUSE_SENSITIVITY = 0.003
const MAX_LOOK_ANGLE = 1.4

var look_angle = 0.0

func _ready():
	Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _input(event: InputEvent):
	if event is InputEventMouseMotion:
		var mouse_motion = event as InputEventMouseMotion
		
		get_parent().rotate_y(-mouse_motion.relative.x * MOUSE_SENSITIVITY)
		
		look_angle -= mouse_motion.relative.y * MOUSE_SENSITIVITY
		look_angle = clamp(look_angle, -MAX_LOOK_ANGLE, MAX_LOOK_ANGLE)
		
		rotation.x = look_angle
