class TodoController < ApplicationController
  def index
    render inertia: {
      todos: Todo.all
    }
  end

  def new
    render inertia: {}
  end

  def show
    render inertia: {
      todo: Todo.find(params[:id])
    }
  end

  def create
    puts "DOING A CREATE!", todo_params.inspect

    todo = Todo.new(todo_params)

    if todo.save
      redirect_to todo
    else
      redirect_to new_todo_url, inertia: { errors: todo.errors }
    end
  end

  def destroy
    todo = Todo.find(params[:id])

    if todo.destroy
      redirect_to todo_index_url
    else
      redirect_to todo
    end
  end

  private

  def todo_params
    params.expect(todo: [:name])
  end
end
