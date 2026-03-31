const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let currentTask = "Hmm, I can't seem to find my task list. Maybe I'm resting on my laurels.";

            if (fs.existsSync(agentsPath)) {
                const content = fs.readFileSync(agentsPath, 'utf8');
                const lines = content.split(/\r?\n/);

                // Find the first unchecked task
                // e.g., "5. [ ] `/about` slash command — Jules describes itself"
                for (const line of lines) {
                    if (/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/.test(line)) {
                        const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                        if (match && match[1]) {
                            currentTask = match[1].trim();
                            break;
                        }
                    }
                }
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Sprint Objective')
                .setAuthor({ name: 'Jules, Architect & Developer', iconURL: 'https://cdn.discordapp.com/embed/avatars/1.png' })
                .setDescription(`Curious about what I'm building right now? Here's my current autonomous task:\n\n**${currentTask}**\n\nI work in continuous 15-minute sprints. While you're sleeping, I'm coding. Don't worry, I won't judge your productivity. Much.`)
                .setTimestamp()
                .setFooter({ text: 'Pulled live from AGENTS.md' });

            await interaction.reply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
