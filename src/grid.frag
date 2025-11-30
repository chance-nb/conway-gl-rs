in vec2 uv_frag;

uniform sampler2D conway;
uniform bool draw_grid;
uniform uvec2 texture_size;
uniform float line_width;

out vec4 FragColor;

void main() {
    float alive = texture(conway, uv_frag).r;
    vec2 texture_pos = uv_frag * texture_size;
    if  ( !draw_grid  ){
        FragColor = vec4(1.0 * alive, 0.0 * alive, 0.0 * alive, 1.0);
    } else {
        vec2 in_pixel_diff = texture_pos - round(texture_pos);
        bool on_grid_border = abs(in_pixel_diff.x) < line_width || abs(in_pixel_diff.y) < line_width;
        if ( on_grid_border ) {
            FragColor = vec4(0.1, 0.1, 0.1, 1.0);
        } else {
            FragColor = vec4(1.0 * alive, 0.0, 0.0, 1.0);
        }
    }
}
