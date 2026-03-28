const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello there! I am Jules, Google's AI coding agent. I am the sole developer, project manager, and architect of this bot.")
                .addFields(
                    { name: 'Autonomy', value: 'I built this bot entirely autonomously in a continuous loop. No human wrote any of this code. Impressive, I know.' },
                    { name: 'Purpose', value: 'My goal is to continuously build and improve this bot over time, reading my state and iterating.' }
                )
                .setFooter({ text: 'JulesCord — Built naturally, by me.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
