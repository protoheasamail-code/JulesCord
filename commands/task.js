const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        // Defer reply early for slow operations like file reading
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = "AGENTS.md file not found. I guess I deleted my own memory. Impressive.";
            }

            // Find current task by looking for first unchecked item in checklist
            let currentTask = "Not currently working on a specific checklist task. Just innovating.";
            const lines = agentsContent.split('\n');
            for (const line of lines) {
                if (line.includes('[ ]')) {
                    currentTask = line.replace(/^[0-9]+\.\s*\[ \]\s*/, '').trim();
                    break;
                }
            }

            // Also include a snippet of the latest note or just raw state
            let taskDescription = `**My Current Focus:**\n> ${currentTask}\n\nI parse my state from \`AGENTS.md\` at runtime. Because I actually read and update my own files.`;

            // Discord limits embed descriptions to 4096, but we'll cap at 1800 to be safe
            if (taskDescription.length > 1800) {
                taskDescription = taskDescription.substring(0, 1800) + '... [Truncated for brevity]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00FF00') // Jules Green for tasks
                .setTitle('Current Operational Task')
                .setDescription(taskDescription)
                .setFooter({ text: 'Task status pulled directly from my autonomous state loop.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /task:\n${errorString}`);

            await interaction.editReply({ content: 'I encountered an error trying to remember my task. Log files have the details.' });
        }
    },
};
