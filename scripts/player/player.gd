extends CharacterBody3D

const SPEED = 25.0
const ACCELERATION = 8.0
const AIR_ACCELERATION = 3.0
const JUMP_FORCE = 15.0
const GRAVITY = 30.0
const ROTATION_SPEED = 2.0

var camera: Camera3D
var current_velocity = Vector3.ZERO

func _ready():
	camera = $Camera3D
	Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _process(_delta):
	if Input.is_action_just_pressed("ui_cancel"):
		Input.mouse_mode = Input.MOUSE_MODE_VISIBLE if Input.mouse_mode == Input.MOUSE_MODE_CAPTURED else Input.MOUSE_MODE_CAPTURED

func _physics_process(delta):
	var input_dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
	var camera_forward = -camera.global_transform.basis.z
	var camera_right = camera.global_transform.basis.x
	
	var move_direction = (camera_forward * input_dir.y + camera_right * input_dir.x).normalized()
	
	if is_on_floor():
		if input_dir != Vector2.ZERO:
			current_velocity = current_velocity.move_toward(move_direction * SPEED, ACCELERATION * delta)
		else:
			current_velocity = current_velocity.move_toward(Vector3.ZERO, ACCELERATION * delta * 0.5)
		
		if Input.is_action_just_pressed("ui_accept"):
			current_velocity.y = JUMP_FORCE
	else:
		var target_horizontal = move_direction * SPEED if input_dir != Vector2.ZERO else current_velocity * Vector3(1, 0, 1)
		current_velocity = current_velocity.move_toward(target_horizontal + Vector3(0, current_velocity.y, 0), AIR_ACCELERATION * delta)
	
	current_velocity.y -= GRAVITY * delta
	
	velocity = current_velocity
	move_and_slide()
	current_velocity = velocity
