extends Area3D

signal collected

var bob_speed = 2.0
var bob_amount = 0.5
var initial_position: Vector3
var bob_offset = 0.0
var collected_flag = false

func _ready():
	initial_position = position
	add_to_group("milk")
	area_entered.connect(_on_area_entered)

func _process(delta):
	if not collected_flag:
		bob_offset += delta * bob_speed
		position.y = initial_position.y + sin(bob_offset) * bob_amount
		rotate_y(delta)

func _on_area_entered(area: Area3D):
	if area.is_in_group("player") and not collected_flag:
		collected_flag = true
		collected.emit()
		queue_free()
