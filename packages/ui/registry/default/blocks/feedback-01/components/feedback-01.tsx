"use client"

import { useState } from "react"
import { toast } from "sonner"

import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Rating } from "@/registry/default/ui/rating"
import { Textarea } from "@/registry/default/ui/textarea"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group"

const topics = ["Bug", "Idea", "Question", "Other"]

export function Feedback01() {
  const [rating, setRating] = useState(0)
  const [topic, setTopic] = useState(["Idea"])
  const [message, setMessage] = useState("")

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-lg">Send feedback</CardTitle>
        <CardDescription>We read every message.</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Send the rating, topic and message to your API here. */}
        <Form
          onFormSubmit={() => {
            toast("Thanks, your feedback is on its way.")
            setRating(0)
            setMessage("")
          }}
        >
          <FieldGroup>
            <FieldSet>
              <FieldLegend variant="label">How is it going?</FieldLegend>
              <Rating
                value={rating}
                onValueChange={setRating}
                aria-label="Rating"
              />
            </FieldSet>
            <FieldSet>
              <FieldLegend variant="label">Topic</FieldLegend>
              <ToggleGroup
                variant="outline"
                value={topic}
                // Keeps one topic picked: clicking the picked one again does nothing.
                onValueChange={(value) => value.length && setTopic(value)}
                aria-label="Topic"
              >
                {topics.map((item) => (
                  <ToggleGroupItem key={item} value={item}>
                    {item}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </FieldSet>
            <Field name="message">
              <FieldLabel>Message</FieldLabel>
              <Textarea
                required
                maxLength={500}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell us what happened, or what you'd like to see."
              />
              <FieldDescription className="text-end tabular-nums">
                {message.length} / 500
              </FieldDescription>
            </Field>
            <Button type="submit" disabled={!message.trim()}>
              Send feedback
            </Button>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>
  )
}
